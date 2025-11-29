import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  // UPDATED: Now looks for ?userId=... in the URL
  @Get(':id')
  findOne(@Param('id') id: string, @Query('userId') userId: string) {
    return this.coursesService.findOne(id, userId);
  }

  @Post('complete')
  completeLesson(@Body() body: { userId: string; lessonId: string }) {
    return this.coursesService.completeLesson(body.userId, body.lessonId);
  }
}