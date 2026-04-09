import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

@Injectable()
export class PeopleService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2,
  ) {}

  // ==========================================
  // CRUD
  // ==========================================

  async findAll(tenantId: string, options?: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { status, search, page = 1, limit = 20 } = options || {};

    const where: any = { tenantId };

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.person.findMany({
        where,
        include: {
          tags: { include: { tag: true } },
        },
        orderBy: { lastName: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.person.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(tenantId: string, id: string) {
    const person = await this.prisma.person.findFirst({
      where: { id, tenantId },
      include: {
        tags: { include: { tag: true } },
        notes: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        timeline: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
        groupMembers: {
          include: {
            group: { select: { id: true, name: true } },
          },
        },
        assignments: {
          include: {
            servicePlan: { select: { id: true, date: true, service: { select: { name: true } } } },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!person) {
      throw new NotFoundException('Person not found');
    }

    return person;
  }

  async create(tenantId: string, dto: CreatePersonDto, authorId?: string) {
    const { tagIds, address, customFields, ...personData } = dto;

    // Criar pessoa
    const person = await this.prisma.person.create({
      data: {
        ...personData,
        tenantId,
        address: address ? JSON.stringify(address) : undefined,
        customFields: customFields ? JSON.stringify(customFields) : undefined,
        tags: tagIds && tagIds.length > 0
          ? {
              create: tagIds.map((tagId) => ({ tagId })),
            }
          : undefined,
      },
      include: {
        tags: { include: { tag: true } },
      },
    });

    // Timeline event
    await this.createTimelineEvent(tenantId, person.id, 'person_created', JSON.stringify({
      firstName: person.firstName,
      lastName: person.lastName,
    }));

    // Emitir evento interno
    this.eventEmitter.emit('person.created', {
      tenantId,
      personId: person.id,
      person,
    });

    return person;
  }

  async update(tenantId: string, id: string, dto: UpdatePersonDto, authorId?: string) {
    const existing = await this.prisma.person.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Person not found');
    }

    // Se status mudou, registrar na timeline
    if (dto.status && dto.status !== existing.status) {
      await this.createTimelineEvent(tenantId, id, 'status_changed', {
        from: existing.status,
        to: dto.status,
      });
    }

    const updated = await this.prisma.person.update({
      where: { id },
      data: dto,
      include: {
        tags: { include: { tag: true } },
      },
    });

    this.eventEmitter.emit('person.updated', {
      tenantId,
      personId: id,
      changes: dto,
    });

    return updated;
  }

  async remove(tenantId: string, id: string) {
    const existing = await this.prisma.person.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Person not found');
    }

    await this.prisma.person.delete({ where: { id } });

    this.eventEmitter.emit('person.deleted', {
      tenantId,
      personId: id,
    });

    return { deleted: true };
  }

  // ==========================================
  // TAGS
  // ==========================================

  async addTag(tenantId: string, personId: string, tagId: string) {
    const person = await this.prisma.person.findFirst({
      where: { id: personId, tenantId },
    });
    if (!person) throw new NotFoundException('Person not found');

    const tag = await this.prisma.tag.findFirst({
      where: { id: tagId, tenantId },
    });
    if (!tag) throw new NotFoundException('Tag not found');

    // Verificar duplicata
    const existing = await this.prisma.personTag.findUnique({
      where: { personId_tagId: { personId, tagId } },
    });
    if (existing) throw new BadRequestException('Tag already assigned');

    const personTag = await this.prisma.personTag.create({
      data: { personId, tagId },
      include: { tag: true },
    });

    await this.createTimelineEvent(tenantId, personId, 'tag_added', {
      tagName: tag.name,
    });

    return personTag;
  }

  async removeTag(tenantId: string, personId: string, tagId: string) {
    await this.prisma.personTag.deleteMany({
      where: { personId, tagId },
    });
    return { removed: true };
  }

  // ==========================================
  // NOTES
  // ==========================================

  async createNote(
    tenantId: string,
    personId: string,
    data: { title?: string; content: string; type?: string; isPrivate?: boolean },
    authorId: string,
  ) {
    const person = await this.prisma.person.findFirst({
      where: { id: personId, tenantId },
    });
    if (!person) throw new NotFoundException('Person not found');

    const note = await this.prisma.note.create({
      data: {
        ...data,
        tenantId,
        personId,
        authorId,
      },
    });

    await this.createTimelineEvent(tenantId, personId, 'note_created', {
      noteId: note.id,
      type: note.type,
    });

    return note;
  }

  async getNotes(tenantId: string, personId: string) {
    return this.prisma.note.findMany({
      where: { tenantId, personId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ==========================================
  // TIMELINE
  // ==========================================

  async createTimelineEvent(
    tenantId: string,
    personId: string,
    type: string,
    payload?: string | Record<string, any>,
  ) {
    return this.prisma.timelineEvent.create({
      data: {
        tenantId,
        personId,
        type,
        payload: typeof payload === 'string' ? payload : payload ? JSON.stringify(payload) : undefined,
      },
    });
  }

  async getTimeline(tenantId: string, personId: string) {
    return this.prisma.timelineEvent.findMany({
      where: { tenantId, personId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  // ==========================================
  // TAGS CRUD
  // ==========================================

  async getAllTags(tenantId: string) {
    return this.prisma.tag.findMany({
      where: { tenantId },
      orderBy: { name: 'asc' },
    });
  }

  async createTag(tenantId: string, data: { name: string; color?: string }) {
    return this.prisma.tag.create({
      data: { ...data, tenantId },
    });
  }

  async deleteTag(tenantId: string, id: string) {
    await this.prisma.tag.deleteMany({
      where: { id, tenantId },
    });
    return { deleted: true };
  }
}
