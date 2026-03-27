import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class ExamService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateExamDto) {
    const sectionLessonId = Number(payload.sectionLessonId);

    const checkSection = await this.prisma.sectionLesson.findUnique({
      where: {
        id: sectionLessonId
      }
    });

    if (!checkSection) {
      throw new Error('Bunday bo\'lim mavjud emas');
    }

    const exam = await this.prisma.exam.create({
      data: {
        question: payload.question,
        variantA: payload.variantA,
        variantB: payload.variantB,
        variantC: payload.variantC,
        variantD: payload.variantD,
        answer: payload.answer,
        sectionLessonId
      }
    });

    return {
      message: "Imtihon savoli muvaffaqiyatli yaratildi",
      exam
    }
  }

  async findAll() {
    return await this.prisma.exam.findMany({
      where: {
        isactive: true
      },
      include: {
        section: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.exam.findMany({
      where: {
        isactive: false
      },
      include: {
        section: true
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.exam.findUnique({
      where: {
        id,
        isactive: true
      },
      include: {
        section: true
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday imtihon savoli topilmadi');
    }

    return checkId;
  }

  async findBySection(sectionLessonId: number) {
    return await this.prisma.exam.findMany({
      where: {
        sectionLessonId,
        isactive: true
      }
    });
  }

  async update(id: number, payload: UpdateExamDto) {
    const data: any = { ...payload };
    await this.findOne(id);

    if (payload.sectionLessonId) {
      const checkSection = await this.prisma.sectionLesson.findUnique({
        where: {
          id: Number(payload.sectionLessonId)
        }
      });

      if (!checkSection) {
        throw new Error('Bunday bo\'lim mavjud emas');
      }

      data.sectionLessonId = Number(payload.sectionLessonId);
    }

    const exam = await this.prisma.exam.update({
      where: {
        id
      },
      data
    });

    return {
      message: "Imtihon savoli muvaffaqiyatli yangilandi",
      exam
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.exam.update({
      where: {
        id
      },
      data: {
        isactive: false
      }
    });
    return {
      message: "Imtihon savoli muvaffaqiyatli o'chirildi"
    }
  }
}
