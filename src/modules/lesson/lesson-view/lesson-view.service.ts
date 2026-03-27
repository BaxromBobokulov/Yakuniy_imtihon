import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonViewDto } from './dto/create-lesson-view.dto';
import { UpdateLessonViewDto } from './dto/update-lesson-view.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class LessonViewService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateLessonViewDto, userId: number) {
    const lessonId = Number(payload.lessonId);

    const checkLesson = await this.prisma.lesson.findUnique({
      where: {
        id: lessonId,
        isactive: true
      }
    });

    if (!checkLesson) {
      throw new NotFoundException('Bunday dars topilmadi');
    }

    const existing = await this.prisma.lessonView.findFirst({
      where: {
        userId,
        lessonId,
        isactive: true
      }
    });

    if (existing) {
      return {
        message: 'Ko\'rishlar allaqachon yaratilgan',
        lessonView: existing
      };
    }

    const lessonView = await this.prisma.lessonView.create({
      data: {
        userId,
        lessonId,
        view: true
      }
    });

    return {
      message: "Dars ko'rish muvaffaqiyatli qo'shildi",
      lessonView
    };
  }

  async findAll() {
    return await this.prisma.lessonView.findMany({
      where: {
        isactive: true
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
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

  async findMyViews(userId: number) {
    return await this.prisma.lessonView.findMany({
      where: {
        userId,
        isactive: true
      },
      include: {
        lesson: {
          select: {
            id: true,
            name: true,
            about: true,
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.lessonView.findUnique({
      where: {
        id,
        isactive: true
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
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
      throw new NotFoundException('Bunday ko\'rish topilmadi');
    }

    return checkId;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.lessonView.update({
      where: { id },
      data: {
        isactive: false
      }
    });

    return {
      message: "Ko'rish muvaffaqiyatli o'chirildi"
    };
  }
}
