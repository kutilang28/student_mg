import {
  IsEmail,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  nim?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Format email tidak valid' })
  email?: string;

  @IsOptional()
  @IsString()
  major?: string;

  @IsOptional()
  @IsInt({ message: 'Semester harus berupa bilangan bulat' })
  @Min(1)
  @Max(14)
  semester?: number;

  @IsOptional()
  @IsNumber({}, { message: 'IPK harus berupa angka' })
  @Min(0)
  @Max(4)
  gpa?: number;
}