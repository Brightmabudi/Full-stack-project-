import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoursesModule } from './courses/courses.module';
import { PrismaService } from './prisma/prisma.service';
import { AuthModule } from './auth/auth.module'; // <--- Check this import

@Module({
  imports: [CoursesModule, AuthModule], // <--- Check this array
  controllers: [AppController],
  providers: [AppService, PrismaService],
  exports: [PrismaService],
})
export class AppModule {}