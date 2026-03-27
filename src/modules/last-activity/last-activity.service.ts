import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLastActivityDto } from './dto/create-last-activity.dto';
import { UpdateLastActivityDto } from './dto/update-last-activity.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class LastActivityService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateLastActivityDto) {
    const userId = Number(payload.userId);
    const courseId = Number(payload.courseId);
    const sectionId = Number(payload.sectionId);
    const lessonId = Number(payload.lessonId);

    const checkUser = await this.prisma.users.findUnique({
      where: { id: userId, isactive: true }
    });

    if (!checkUser) {
      throw new NotFoundException('Bunday foydalanuvchi topilmadi');
    }

    const checkCourse = await this.prisma.course.findUnique({
      where: { id: courseId, isactive: true }
    });

    if (!checkCourse) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }

    const checkSection = await this.prisma.sectionLesson.findUnique({
      where: { id: sectionId, isactive: true }
    });

    if (!checkSection) {
      throw new NotFoundException('Bunday bo\'lim topilmadi');
    }

    const checkLesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId, isactive: true }
    });

    if (!checkLesson) {
      throw new NotFoundException('Bunday dars topilmadi');
    }

    const existing = await this.prisma.lastActivity.findUnique({
      where: { userId }
    });

    if (existing) {
      const updated = await this.prisma.lastActivity.update({
        where: { userId },
        data: {
          courseId,
          sectionId,
          lessonId,
          url: payload.url,
          isactive: true
        }
      });

      return {
        message: "So'nggi faollik muvaffaqiyatli yangilandi",
        lastActivity: updated
      };
    }

    const lastActivity = await this.prisma.lastActivity.create({
      data: {
        userId,
        courseId,
        sectionId,
        lessonId,
        url: payload.url
      }
    });

    return {
      message: "So'nggi faollik muvaffaqiyatli saqlandi",
      lastActivity
    };
  }

  async findAll() {
    return await this.prisma.lastActivity.findMany({
      where: { isactive: true },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          }
        },
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        section: {
          select: {
            id: true,
            name: true,
          }
        },
        lesson: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.lastActivity.findUnique({
      where: { id, isactive: true },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          }
        },
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        section: {
          select: {
            id: true,
            name: true,
          }
        },
        lesson: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday faollik topilmadi');
    }

    return checkId;
  }

  async findMyActivity(userId: number) {
    const activity = await this.prisma.lastActivity.findUnique({
      where: { userId, isactive: true },
      include: {
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        section: {
          select: {
            id: true,
            name: true,
          }
        },
        lesson: {
          select: {
            id: true,
            name: true,
            about: true,
          }
        }
      }
    });

    if (!activity) {
      throw new NotFoundException('Sizning faolligingiz topilmadi');
    }

    return activity;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.lastActivity.update({
      where: { id },
      data: { isactive: false }
    });

    return {
      message: "Faollik muvaffaqiyatli o'chirildi"
    };
  }
}
