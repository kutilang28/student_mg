import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { AiService } from './ai.service';
import { ExtractStudentDto } from './dto/extract-student.dto';

@Controller('ai')
@UseGuards(JwtAuthGuard, ApiKeyGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('extract-student')
  async extractStudent(@Body() dto: ExtractStudentDto) {
    const result = await this.aiService.extractStudentFromText(dto.rawText);
    return {
      message: 'Draf data mahasiswa berhasil diekstrak oleh AI. Harap verifikasi sebelum menyimpan.',
      draft: result.draft,
      warnings: result.warnings,
    };
  }
}