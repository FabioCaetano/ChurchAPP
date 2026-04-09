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
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { TenantGuard } from '../../common/guards/tenant.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { TenantId } from '../../common/decorators/tenant-id.decorator';

@UseGuards(JwtAuthGuard, TenantGuard, RolesGuard)
@Controller('groups')
export class GroupsController {
  constructor(private groupsService: GroupsService) {}

  // ==========================================
  // GRUPOS
  // ==========================================

  @Get()
  async findAll(
    @TenantId() tenantId: string,
    @Query('type') type?: string,
    @Query('isActive') isActive?: string,
  ) {
    return this.groupsService.findAll(tenantId, {
      type,
      isActive: isActive !== undefined ? isActive === 'true' : undefined,
    });
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.groupsService.findOne(tenantId, id);
  }

  @Post()
  @Roles('admin', 'leader')
  async create(
    @TenantId() tenantId: string,
    @Body() dto: CreateGroupDto,
  ) {
    return this.groupsService.create(tenantId, dto);
  }

  @Put(':id')
  @Roles('admin', 'leader')
  async update(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: Partial<CreateGroupDto>,
  ) {
    return this.groupsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('admin')
  async deactivate(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.groupsService.deactivate(tenantId, id);
  }

  // ==========================================
  // MEMBROS
  // ==========================================

  @Get(':id/members')
  async getMembers(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.groupsService.getMembers(tenantId, id);
  }

  @Post(':id/members')
  @Roles('admin', 'leader')
  async addMember(
    @TenantId() tenantId: string,
    @Param('id') groupId: string,
    @Body() dto: AddMemberDto,
  ) {
    return this.groupsService.addMember(tenantId, groupId, dto);
  }

  @Delete(':id/members/:personId')
  @Roles('admin', 'leader')
  async removeMember(
    @TenantId() tenantId: string,
    @Param('id') groupId: string,
    @Param('personId') personId: string,
  ) {
    return this.groupsService.removeMember(tenantId, groupId, personId);
  }
}
