import { Module } from '@nestjs/common';
import { AiModule } from './ai/ai.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { StudentModule } from './student/student.module.js';

@Module({
  imports: [AuthModule, PrismaModule, StudentModule, AiModule],
})
export class AppModule {}
