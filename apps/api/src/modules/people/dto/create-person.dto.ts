import { IsEmail, IsEnum, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class CreatePersonDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsObject()
  @IsOptional()
  address?: Record<string, any>;

  @IsOptional()
  dateOfBirth?: Date;

  @IsEnum(['male', 'female', 'other'])
  @IsOptional()
  gender?: string;

  @IsEnum(['single', 'married', 'divorced', 'widowed'])
  @IsOptional()
  maritalStatus?: string;

  @IsEnum(['visitor', 'attender', 'member', 'inactive'])
  @IsOptional()
  status?: string;

  @IsEnum(['person', 'child'])
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @IsObject()
  @IsOptional()
  customFields?: Record<string, any>;

  @IsOptional()
  tagIds?: string[];
}
