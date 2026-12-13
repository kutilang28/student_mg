import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty({ message: 'NIM tidak boleh kosong' })
  nim: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  name: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Jurusan tidak boleh kosong' })
  major: string;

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