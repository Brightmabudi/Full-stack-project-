import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.course.findMany({
      include: {
        _count: { select: { lessons: true } }
      }
    });
  }

  async findOne(id: string, userId?: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          include: {
            completedBy: {
              where: { userId: userId || 'no-user' }
            }
          }
        }
      }
    });

    if (!course) return null;

    return {
      ...course,
      lessons: course.lessons.map(lesson => ({
        id: lesson.id,
        title: lesson.title,
        type: lesson.type,
        content: lesson.content,
        xpReward: lesson.xpReward,
        quiz: lesson.quiz,
        completed: lesson.completedBy.length > 0
      }))
    };
  }

  async completeLesson(userId: string, lessonId: string) {
    // 1. Check lesson exists
    const lesson = await this.prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) throw new NotFoundException('Lesson not found');

    // 2. Check if user already completed
    const existing = await this.prisma.userProgress.findUnique({
      where: { userId_lessonId: { userId, lessonId } }
    });
    if (existing) return { message: 'Already completed' };

    // 3. Save progress in transaction
    await this.prisma.$transaction([
      this.prisma.userProgress.create({ data: { userId, lessonId } }),
      this.prisma.user.update({
        where: { id: userId },
        data: { xp: { increment: lesson.xpReward } }
      })
    ]);

    return { success: true, xpEarned: lesson.xpReward };
  }
}
