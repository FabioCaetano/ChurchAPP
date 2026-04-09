import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateServiceDto, CreateServicePlanDto, AssignVolunteerDto } from './dto/create-service.dto';

@Injectable()
export class ServicePlansService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2,
  ) {}

  // ==========================================
  // SERVICES (Tipos de culto)
  // ==========================================

  async findAllServices(tenantId: string) {
    return this.prisma.service.findMany({
      where: { tenantId, isActive: true },
      orderBy: { name: 'asc' },
    });
  }

  async createService(tenantId: string, dto: CreateServiceDto) {
    return this.prisma.service.create({
      data: {
        ...dto,
        tenantId,
      },
    });
  }

  // ==========================================
  // SERVICE PLANS (Instâncias de culto)
  // ==========================================

  async findAllPlans(tenantId: string, options?: {
    serviceId?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
  }) {
    const { serviceId, startDate, endDate, status } = options || {};

    const where: any = { tenantId };

    if (serviceId) where.serviceId = serviceId;
    if (status) where.status = status;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    return this.prisma.servicePlan.findMany({
      where,
      include: {
        service: { select: { id: true, name: true } },
        _count: {
          select: { assignments: true },
        },
      },
      orderBy: { date: 'asc' },
    });
  }

  async findOnePlan(tenantId: string, id: string) {
    const plan = await this.prisma.servicePlan.findFirst({
      where: { id, tenantId },
      include: {
        service: { select: { id: true, name: true, description: true } },
        assignments: {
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
          orderBy: { role: 'asc' },
        },
      },
    });

    if (!plan) {
      throw new NotFoundException('Service plan not found');
    }

    return plan;
  }

  async createPlan(tenantId: string, dto: CreateServicePlanDto) {
    // Verificar se service existe
    const service = await this.prisma.service.findFirst({
      where: { id: dto.serviceId, tenantId },
    });
    if (!service) {
      throw new NotFoundException('Service type not found');
    }

    const plan = await this.prisma.servicePlan.create({
      data: {
        tenantId,
        serviceId: dto.serviceId,
        date: new Date(dto.date),
        notes: dto.notes,
        status: dto.status || 'draft',
      },
    });

    this.eventEmitter.emit('service_plan.created', {
      tenantId,
      planId: plan.id,
      plan,
    });

    return plan;
  }

  async updatePlan(tenantId: string, id: string, dto: Partial<CreateServicePlanDto>) {
    const existing = await this.prisma.servicePlan.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Service plan not found');
    }

    const data: any = { ...dto };
    if (dto.date) data.date = new Date(dto.date);

    return this.prisma.servicePlan.update({
      where: { id },
      data,
    });
  }

  async publishPlan(tenantId: string, id: string) {
    const existing = await this.prisma.servicePlan.findFirst({
      where: { id, tenantId },
    });

    if (!existing) {
      throw new NotFoundException('Service plan not found');
    }

    if (existing.status !== 'draft' && existing.status !== 'scheduled') {
      throw new BadRequestException('Cannot publish a plan that is already completed or cancelled');
    }

    return this.prisma.servicePlan.update({
      where: { id },
      data: { status: 'published' },
    });
  }

  // ==========================================
  // VOLUNTEER ASSIGNMENTS
  // ==========================================

  async assignVolunteer(tenantId: string, planId: string, dto: AssignVolunteerDto) {
    const plan = await this.prisma.servicePlan.findFirst({
      where: { id: planId, tenantId },
    });
    if (!plan) throw new NotFoundException('Service plan not found');

    const person = await this.prisma.person.findFirst({
      where: { id: dto.personId, tenantId },
    });
    if (!person) throw new NotFoundException('Person not found');

    const assignment = await this.prisma.volunteerAssignment.create({
      data: {
        tenantId,
        servicePlanId: planId,
        personId: dto.personId,
        role: dto.role,
        status: 'assigned',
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
        type: 'service_assigned',
        payload: JSON.stringify({
          planId,
          serviceName: plan.serviceId,
          role: dto.role,
          date: plan.date,
        }),
      },
    });

    this.eventEmitter.emit('volunteer.assigned', {
      tenantId,
      planId,
      personId: dto.personId,
      assignment,
    });

    return assignment;
  }

  async updateAssignmentStatus(
    tenantId: string,
    planId: string,
    personId: string,
    status: string, // assigned | confirmed | declined | completed | no_show
  ) {
    const assignment = await this.prisma.volunteerAssignment.findFirst({
      where: {
        servicePlanId: planId,
        personId,
        tenantId,
      },
    });

    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }

    return this.prisma.volunteerAssignment.update({
      where: { id: assignment.id },
      data: { status },
    });
  }

  async removeAssignment(
    tenantId: string,
    planId: string,
    personId: string,
  ) {
    await this.prisma.volunteerAssignment.deleteMany({
      where: {
        servicePlanId: planId,
        personId,
        tenantId,
      },
    });
    return { removed: true };
  }

  async getAssignments(tenantId: string, planId: string) {
    return this.prisma.volunteerAssignment.findMany({
      where: { servicePlanId: planId, tenantId },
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
      orderBy: { role: 'asc' },
    });
  }
}
