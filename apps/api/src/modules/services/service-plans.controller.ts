import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ServicePlansService } from './service-plans.service';
import { CreateServiceDto, CreateServicePlanDto, AssignVolunteerDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { TenantGuard } from '../../common/guards/tenant.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { TenantId } from '../../common/decorators/tenant-id.decorator';

@UseGuards(JwtAuthGuard, TenantGuard, RolesGuard)
@Controller('services')
export class ServicePlansController {
  constructor(private servicePlansService: ServicePlansService) {}

  // ==========================================
  // SERVICE TYPES
  // ==========================================

  @Get('types')
  async findAllServices(@TenantId() tenantId: string) {
    return this.servicePlansService.findAllServices(tenantId);
  }

  @Post('types')
  @Roles('admin', 'leader')
  async createService(
    @TenantId() tenantId: string,
    @Body() dto: CreateServiceDto,
  ) {
    return this.servicePlansService.createService(tenantId, dto);
  }

  // ==========================================
  // SERVICE PLANS
  // ==========================================

  @Get()
  async findAllPlans(
    @TenantId() tenantId: string,
    @Query('serviceId') serviceId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('status') status?: string,
  ) {
    return this.servicePlansService.findAllPlans(tenantId, {
      serviceId,
      startDate,
      endDate,
      status,
    });
  }

  @Get(':id')
  async findOnePlan(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.servicePlansService.findOnePlan(tenantId, id);
  }

  @Post()
  @Roles('admin', 'leader')
  async createPlan(
    @TenantId() tenantId: string,
    @Body() dto: CreateServicePlanDto,
  ) {
    return this.servicePlansService.createPlan(tenantId, dto);
  }

  @Put(':id')
  @Roles('admin', 'leader')
  async updatePlan(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: Partial<CreateServicePlanDto>,
  ) {
    return this.servicePlansService.updatePlan(tenantId, id, dto);
  }

  @Post(':id/publish')
  @Roles('admin', 'leader')
  async publishPlan(
    @TenantId() tenantId: string,
    @Param('id') id: string,
  ) {
    return this.servicePlansService.publishPlan(tenantId, id);
  }

  // ==========================================
  // ASSIGNMENTS
  // ==========================================

  @Get(':id/assignments')
  async getAssignments(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.servicePlansService.getAssignments(tenantId, id);
  }

  @Post(':id/assignments')
  @Roles('admin', 'leader')
  async assignVolunteer(
    @TenantId() tenantId: string,
    @Param('id') planId: string,
    @Body() dto: AssignVolunteerDto,
  ) {
    return this.servicePlansService.assignVolunteer(tenantId, planId, dto);
  }

  @Put(':id/assignments/:personId/status')
  async updateAssignmentStatus(
    @TenantId() tenantId: string,
    @Param('id') planId: string,
    @Param('personId') personId: string,
    @Body('status') status: string,
  ) {
    return this.servicePlansService.updateAssignmentStatus(tenantId, planId, personId, status);
  }

  @Delete(':id/assignments/:personId')
  @Roles('admin', 'leader')
  async removeAssignment(
    @TenantId() tenantId: string,
    @Param('id') planId: string,
    @Param('personId') personId: string,
  ) {
    return this.servicePlansService.removeAssignment(tenantId, planId, personId);
  }
}
