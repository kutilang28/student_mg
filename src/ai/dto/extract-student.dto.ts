import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ExtractStudentDto {
  @IsString({ message: 'Teks input harus berupa string' })
  @IsNotEmpty({ message: 'Teks biodata tidak boleh kosong' })
  @MinLength(10, { message: 'Teks terlalu pendek, minimal 10 karakter' })
  @MaxLength(1500, {
    message: 'Teks terlalu panjang, maksimal 1500 karakter untuk mencegah penyalahgunaan token',
  })
  rawText: string;
}