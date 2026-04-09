import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateGroupDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['cell', 'class', 'ministry', 'committee'])
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  meetingDay?: string;

  @IsString()
  @IsOptional()
  meetingTime?: string;

  @IsObject()
  @IsOptional()
  meetingAddress?: Record<string, any>;

  @IsNumber()
  @IsOptional()
  capacity?: number;

  @IsString()
  @IsOptional()
  leaderId?: string;
}
