import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateStudentExamQuestionDto } from './dto/create-student-exam-question.dto';
import { UpdateStudentExamQuestionDto } from './dto/update-student-exam-question.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class StudentExamQuestionService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateStudentExamQuestionDto, userId: number) {
    const examId = Number(payload.examId);
    const sectionLessonId = Number(payload.sectionLessonId);

    const checkExam = await this.prisma.exam.findUnique({
      where: {
        id: examId,
        isactive: true
      }
    });

    if (!checkExam) {
      throw new NotFoundException('Bunday imtihon savoli mavjud emas');
    }

    const checkSection = await this.prisma.sectionLesson.findUnique({
      where: {
        id: sectionLessonId,
        isactive: true
      }
    });

    if (!checkSection) {
      throw new NotFoundException('Bunday bo\'lim mavjud emas');
    }

    // ✅ Check: student must have watched ALL lessons in this section
    const sectionLessons = await this.prisma.lesson.findMany({
      where: {
        sectionId: sectionLessonId,
        isactive: true
      },
      select: { id: true }
    });

    if (sectionLessons.length > 0) {
      const watchedCount = await this.prisma.lessonView.count({
        where: {
          userId,
          lessonId: { in: sectionLessons.map(l => l.id) },
          view: true,
          isactive: true
        }
      });

      if (watchedCount < sectionLessons.length) {
        throw new ForbiddenException(
          `Imtihon topshirish uchun bo'limdagi barcha darslarni ko'rishingiz kerak. Ko'rilgan: ${watchedCount}/${sectionLessons.length}`
        );
      }
    }

    const alreadyAnswered = await this.prisma.studentExamQuestion.findFirst({
      where: {
        userId,
        examId,
        isactive: true
      }
    });

    if (alreadyAnswered) {
      throw new ForbiddenException('Siz bu savolga allaqachon javob berdingiz');
    }

    const iscorrect = checkExam.answer === payload.answer;

    const studentExamQuestion = await this.prisma.studentExamQuestion.create({
      data: {
        userId,
        examId,
        sectionLessonId,
        answer: payload.answer,
        iscorrect
      }
    });

    return {
      message: iscorrect
        ? "To'g'ri javob! Tabriklaymiz"
        : "Noto'g'ri javob",
      iscorrect,
      studentExamQuestion
    }
  }

  async findAll() {
    return await this.prisma.studentExamQuestion.findMany({
      where: {
        isactive: true
      },
      include: {
        user: true,
        exam: true,
        section: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.studentExamQuestion.findMany({
      where: {
        isactive: false
      },
      include: {
        user: true,
        exam: true,
        section: true
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.studentExamQuestion.findUnique({
      where: {
        id,
        isactive: true
      },
      include: {
        user: true,
        exam: true,
        section: true
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday javob topilmadi');
    }

    return checkId;
  }

  async findByUserAndSection(userId: number, sectionLessonId: number) {
    return await this.prisma.studentExamQuestion.findMany({
      where: {
        userId,
        sectionLessonId,
        isactive: true
      },
      include: {
        exam: true
      }
    });
  }

  async update(id: number, payload: UpdateStudentExamQuestionDto) {
    const data: any = { ...payload };
    await this.findOne(id);

    if (payload.examId) {
      const checkExam = await this.prisma.exam.findUnique({
        where: {
          id: Number(payload.examId),
          isactive: true
        }
      });

      if (!checkExam) {
        throw new NotFoundException('Bunday imtihon savoli mavjud emas');
      }

      data.examId = Number(payload.examId);

      if (payload.answer) {
        data.iscorrect = checkExam.answer === payload.answer;
      }
    }

    if (payload.sectionLessonId) {
      data.sectionLessonId = Number(payload.sectionLessonId);
    }

    const studentExamQuestion = await this.prisma.studentExamQuestion.update({
      where: { id },
      data
    });

    return {
      message: "Javob muvaffaqiyatli yangilandi",
      studentExamQuestion
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.studentExamQuestion.update({
      where: { id },
      data: {
        isactive: false
      }
    });
    return {
      message: "Javob muvaffaqiyatli o'chirildi"
    }
  }
}
