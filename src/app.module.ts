import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { StudentModule } from './student/student.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [PrismaModule, StudentModule, AiModule],
})
export class AppModule {}