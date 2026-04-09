import { IsOptional, IsString, IsEmail, IsEnum, IsObject } from 'class-validator';
import { CreatePersonDto } from './create-person.dto';

// PartialType manual para evitar dependência extra
export class UpdatePersonDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsObject()
  address?: Record<string, any>;

  @IsOptional()
  dateOfBirth?: Date;

  @IsOptional()
  @IsEnum(['male', 'female', 'other'])
  gender?: string;

  @IsOptional()
  @IsEnum(['single', 'married', 'divorced', 'widowed'])
  maritalStatus?: string;

  @IsOptional()
  @IsEnum(['visitor', 'attender', 'member', 'inactive'])
  status?: string;

  @IsOptional()
  @IsEnum(['person', 'child'])
  type?: string;

  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @IsOptional()
  @IsObject()
  customFields?: Record<string, any>;

  @IsOptional()
  tagIds?: string[];
}
