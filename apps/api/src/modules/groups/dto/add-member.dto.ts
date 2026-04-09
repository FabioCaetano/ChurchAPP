import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AddMemberDto {
  @IsString()
  @IsNotEmpty()
  personId: string;

  @IsEnum(['leader', 'co_leader', 'member', 'guest'])
  @IsOptional()
  role?: string;
}
