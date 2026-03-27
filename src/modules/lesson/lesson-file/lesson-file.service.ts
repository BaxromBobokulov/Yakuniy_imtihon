import { Injectable } from '@nestjs/common';
import { CreateLessonFileDto } from './dto/create-lesson-file.dto';
import { UpdateLessonFileDto } from './dto/update-lesson-file.dto';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class LessonFileService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreateLessonFileDto, file: string) {
    const lessonId = Number(payload.lessonId);
    const checkLessonId = await this.prisma.lesson.findUnique({ where: { id: lessonId, isactive: true } });
    if (!checkLessonId) {
      throw new Error('Bunday dars topilmadi');
    }

    const createLessonFile = await this.prisma.lessonFile.create({
      data: {
        lessonId,
        file,
        note: payload.note,
      },
      select: {
        id: true,
        lessonId: true,
        file: true,
        note: true,
        lesson: {
          select: {
            id: true,
            name: true,
            about: true,
          }
        }
      }
    });

    return {
      message: 'Dars fayli muvaffaqiyatli yaratildi',
      data: createLessonFile
    }
  }

  async findAll() {
    return await this.prisma.lessonFile.findMany({
      where: { isactive: true },
      select: {
        id: true,
        lessonId: true,
        file: true,
        note: true,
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

  async findAllArxiv() {
    return await this.prisma.lessonFile.findMany({
      where: { isactive: false },
      select: {
        id: true,
        lessonId: true,
        file: true,
        note: true,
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
    const checkId = await this.prisma.lessonFile.findUnique({
      where: { id, isactive: true },
      select: {
        id: true,
        lessonId: true,
        file: true,
        note: true,
        lesson: {
          select: {
            id: true,
            name: true,
            about: true,
          }
        }
      }
    });

    if (!checkId) {
      throw new Error('Bunday dars fayli topilmadi');
    }

    return checkId;
  }

  async update(id: number, payload : UpdateLessonFileDto, file : string) {
    await this.findOne(id);
    const data = { ...payload };
    if (file) {
      data['file'] = file;
    }

    const updatedLessonFile = await this.prisma.lessonFile.update({
      where: { id },
      data,
    });

    return {
      message: 'Dars fayli muvaffaqiyatli yangilandi',
      data: updatedLessonFile
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.lessonFile.update({
      where: { id },
      data: { isactive: false },
    });

    return {
      message: 'Dars fayli muvaffaqiyatli o\'chirildi',
    };
  }
}
