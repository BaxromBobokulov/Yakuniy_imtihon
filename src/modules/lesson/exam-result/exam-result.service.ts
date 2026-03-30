import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExamResultDto } from './dto/create-exam-result.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class ExamResultService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateExamResultDto, userId: number) {
    const sectionLessonId = Number(payload.sectionLessonId);

    const checkSection = await this.prisma.sectionLesson.findUnique({
      where: {
        id: sectionLessonId,
        isactive: true
      }
    });

    if (!checkSection) {
      throw new NotFoundException('Bunday bo\'lim mavjud emas');
    }

    const alreadyExists = await this.prisma.examResult.findFirst({
      where: {
        userId,
        sectionLessonId,
        isactive: true
      }
    });

    if (alreadyExists) {
      throw new Error('Siz bu bo\'lim uchun allaqachon natija olgansiiz');
    }

    const studentAnswers = await this.prisma.studentExamQuestion.findMany({
      where: {
        userId,
        sectionLessonId,
        isactive: true
      }
    });

    const totalExams = await this.prisma.exam.count({
      where: {
        sectionLessonId,
        isactive: true
      }
    });

    const correctAnswers = studentAnswers.filter(a => a.iscorrect).length;
    const wrongAnswers = studentAnswers.filter(a => !a.iscorrect).length;
    const passed = correctAnswers >= Math.ceil(totalExams / 2);

    const examResult = await this.prisma.examResult.create({
      data: {
        userId,
        sectionLessonId,
        correctAnswers,
        wrongAnswers,
        passed
      }
    });

    return {
      message: passed
        ? "Tabriklaymiz! Siz imtihondan o'tdingiz"
        : "Afsuski, siz imtihondan o'ta olmadingiz",
      passed,
      correctAnswers,
      wrongAnswers,
      totalExams,
      examResult
    }
  }

  async findAll() {
    return await this.prisma.examResult.findMany({
      where: {
        isactive: true
      },
      include: {
        user: true,
        section: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.examResult.findMany({
      where: {
        isactive: false
      },
      include: {
        user: true,
        section: true
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.examResult.findUnique({
      where: {
        id,
        isactive: true
      },
      include: {
        user: true,
        section: true
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday natija topilmadi');
    }

    return checkId;
  }

  async findMyResults(userId: number) {
    return await this.prisma.examResult.findMany({
      where: {
        userId,
        isactive: true
      },
      include: {
        section: true
      }
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.examResult.update({
      where: { id },
      data: {
        isactive: false
      }
    });
    return {
      message: "Natija muvaffaqiyatli o'chirildi"
    }
  }
}
