import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { AddMemberDto } from './dto/add-member.dto';

@Injectable()
export class GroupsService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2,
  ) {}

  // ==========================================
  // CRUD
  // ==========================================

  async findAll(tenantId: string, options?: { type?: string; isActive?: boolean }) {
    const { type, isActive } = options || {};

    const where: any = { tenantId };

    if (type) where.type = type;
    if (isActive !== undefined) where.isActive = isActive;

    return this.prisma.group.findMany({
      where,
      include: {
        members: {
          include: {
            person: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
              },
            },
          },
          where: { leftAt: null },
        },
        _count: {
          select: { members: { where: { leftAt: null } } },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const group = await this.prisma.group.findFirst({
      where: { id, tenantId },
      include: {
        members: {
          include: {
            person: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                status: true,
              },
            },
          },
          where: { leftAt: null },
          orderBy: [
            { role: 'asc' },
            { person: { lastName: 'asc' } },
          ],
        },
      },
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    return group;
  }

  async create(tenantId: string, dto: CreateGroupDto) {
    const { leaderId, meetingAddress, ...groupData } = dto;

    const group = await this.prisma.group.create({
      data: {
        ...groupData,
        tenantId,
        leaderId,
        meetingAddress: meetingAddress ? JSON.stringify(meetingAddress) : undefined,
      },
    });

    // Adicionar líder como membro automaticamente
    if (leaderId) {
      await this.prisma.groupMember.create({
        data: {
          groupId: group.id,
          personId: leaderId,
          role: 'leader',
        },
      });
    }

    this.eventEmitter.emit('group.created', {
      tenantId,
      groupId: group.id,
      group,
    });

    return group;
  }

  async update(tenantId: string, id: string, dto: Partial<CreateGroupDto>) {
    const existing = await this.prisma.group.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Group not found');
    }

    return this.prisma.group.update({
      where: { id },
      data: dto,
    });
  }

  async deactivate(tenantId: string, id: string) {
    const existing = await this.prisma.group.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Group not found');
    }

    return this.prisma.group.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // ==========================================
  // MEMBERS
  // ==========================================

  async addMember(tenantId: string, groupId: string, dto: AddMemberDto) {
    const group = await this.prisma.group.findFirst({
      where: { id: groupId, tenantId },
    });
    if (!group) throw new NotFoundException('Group not found');

    // Verificar se pessoa existe no tenant
    const person = await this.prisma.person.findFirst({
      where: { id: dto.personId, tenantId },
    });
    if (!person) throw new NotFoundException('Person not found');

    // Verificar se já é membro
    const existing = await this.prisma.groupMember.findFirst({
      where: {
        groupId,
        personId: dto.personId,
        leftAt: null,
      },
    });
    if (existing) {
      throw new BadRequestException('Person is already a member of this group');
    }

    const member = await this.prisma.groupMember.create({
      data: {
        groupId,
        personId: dto.personId,
        role: dto.role || 'member',
      },
      include: {
        person: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    // Timeline event
    await this.prisma.timelineEvent.create({
      data: {
        tenantId,
        personId: dto.personId,
        type: 'group_joined',
        payload: JSON.stringify({ groupId, groupName: group.name }),
      },
    });

    this.eventEmitter.emit('group.member.added', {
      tenantId,
      groupId,
      personId: dto.personId,
      member,
    });

    return member;
  }

  async removeMember(tenantId: string, groupId: string, personId: string) {
    const member = await this.prisma.groupMember.findFirst({
      where: {
        groupId,
        personId,
        leftAt: null,
      },
    });

    if (!member) {
      throw new NotFoundException('Member not found in this group');
    }

    // Soft delete — marcar leftAt
    const updated = await this.prisma.groupMember.update({
      where: { id: member.id },
      data: { leftAt: new Date() },
    });

    // Timeline event
    await this.prisma.timelineEvent.create({
      data: {
        tenantId,
        personId,
        type: 'group_left',
        payload: JSON.stringify({ groupId }),
      },
    });

    return updated;
  }

  async getMembers(tenantId: string, groupId: string) {
    const group = await this.prisma.group.findFirst({
      where: { id: groupId, tenantId },
      include: {
        members: {
          where: { leftAt: null },
          include: {
            person: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                status: true,
              },
            },
          },
          orderBy: [
            { role: 'asc' },
            { person: { lastName: 'asc' } },
          ],
        },
      },
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    return group.members;
  }
}
