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
import { PeopleService } from './people.service';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { TenantGuard } from '../../common/guards/tenant.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { TenantId } from '../../common/decorators/tenant-id.decorator';

@UseGuards(JwtAuthGuard, TenantGuard, RolesGuard)
@Controller('people')
export class PeopleController {
  constructor(private peopleService: PeopleService) {}

  // ==========================================
  // PESSOAS
  // ==========================================

  @Get()
  async findAll(
    @TenantId() tenantId: string,
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.peopleService.findAll(tenantId, {
      status,
      search,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 20,
    });
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.peopleService.findOne(tenantId, id);
  }

  @Post()
  async create(
    @TenantId() tenantId: string,
    @Body() dto: CreatePersonDto,
  ) {
    return this.peopleService.create(tenantId, dto);
  }

  @Put(':id')
  async update(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: UpdatePersonDto,
  ) {
    return this.peopleService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('admin', 'leader')
  async remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.peopleService.remove(tenantId, id);
  }

  // ==========================================
  // TAGS
  // ==========================================

  @Get(':id/tags')
  async getPerson(@TenantId() tenantId: string, @Param('id') id: string) {
    const person = await this.peopleService.findOne(tenantId, id);
    return person.tags;
  }

  @Post(':id/tags')
  async addTag(
    @TenantId() tenantId: string,
    @Param('id') personId: string,
    @Body('tagId') tagId: string,
  ) {
    return this.peopleService.addTag(tenantId, personId, tagId);
  }

  @Delete(':id/tags/:tagId')
  async removeTag(
    @TenantId() tenantId: string,
    @Param('id') personId: string,
    @Param('tagId') tagId: string,
  ) {
    return this.peopleService.removeTag(tenantId, personId, tagId);
  }

  // ==========================================
  // NOTES
  // ==========================================

  @Get(':id/notes')
  async getNotes(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.peopleService.getNotes(tenantId, id);
  }

  @Post(':id/notes')
  async createNote(
    @TenantId() tenantId: string,
    @Param('id') personId: string,
    @Body() body: { title?: string; content: string; type?: string; isPrivate?: boolean },
  ) {
    // TODO: pegar authorId do request.user
    return this.peopleService.createNote(tenantId, personId, body, 'system');
  }

  // ==========================================
  // TIMELINE
  // ==========================================

  @Get(':id/timeline')
  async getTimeline(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.peopleService.getTimeline(tenantId, id);
  }

  // ==========================================
  // TAGS ADMIN
  // ==========================================

  @Get('admin/tags')
  @Roles('admin', 'leader')
  async getAllTags(@TenantId() tenantId: string) {
    return this.peopleService.getAllTags(tenantId);
  }

  @Post('admin/tags')
  @Roles('admin', 'leader')
  async createTag(
    @TenantId() tenantId: string,
    @Body() dto: { name: string; color?: string },
  ) {
    return this.peopleService.createTag(tenantId, dto);
  }

  @Delete('admin/tags/:id')
  @Roles('admin')
  async deleteTag(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.peopleService.deleteTag(tenantId, id);
  }
}
