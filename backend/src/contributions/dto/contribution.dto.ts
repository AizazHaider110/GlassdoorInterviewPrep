import { IsNotEmpty, IsString, IsOptional, IsInt } from 'class-validator';

export class CreateContributionDto {
  @IsInt()
  @IsNotEmpty()
  companyId: number;

  @IsString()
  @IsNotEmpty()
  questionText: string;

  @IsString()
  @IsOptional()
  role?: string;

  @IsString()
  @IsOptional()
  questionType?: string;

  @IsString()
  @IsOptional()
  difficulty?: string;

  @IsString()
  @IsOptional()
  interviewDate?: string;

  @IsString()
  @IsOptional()
  experienceNotes?: string;
}
