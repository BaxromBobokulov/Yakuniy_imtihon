import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQuestionAnswerDto } from './dto/create-question-answer.dto';
import { UpdateQuestionAnswerDto } from './dto/update-question-answer.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class QuestionAnswerService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateQuestionAnswerDto, file: string, userId: number) {
    const questionId = Number(payload.questionId);

    const checkQuestion = await this.prisma.question.findUnique({
      where: {
        id: questionId,
        isactive: true
      }
    });

    if (!checkQuestion) {
      throw new NotFoundException('Bunday savol topilmadi');
    }

    const questionAnswer = await this.prisma.questionAnswer.create({
      data: {
        text: payload.text,
        file,
        questionId,
        userId
      }
    });

    return {
      message: "Javob muvaffaqiyatli yuborildi",
      questionAnswer
    };
  }

  async findAll() {
    return await this.prisma.questionAnswer.findMany({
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
        question: {
          select: {
            id: true,
            text: true,
          }
        }
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.questionAnswer.findMany({
      where: {
        isactive: false
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          }
        },
        question: {
          select: {
            id: true,
            text: true,
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.questionAnswer.findUnique({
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
        question: {
          select: {
            id: true,
            text: true,
          }
        }
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday javob topilmadi');
    }

    return checkId;
  }

  async update(id: number, payload: UpdateQuestionAnswerDto, file?: string) {
    await this.findOne(id);
    const data: any = { ...payload };

    if (payload.questionId) {
      const questionId = Number(payload.questionId);
      const checkQuestion = await this.prisma.question.findUnique({
        where: {
          id: questionId,
          isactive: true
        }
      });

      if (!checkQuestion) {
        throw new NotFoundException('Bunday savol topilmadi');
      }

      data.questionId = questionId;
    }

    if (file) {
      data['file'] = file;
    }

    const questionAnswer = await this.prisma.questionAnswer.update({
      where: { id },
      data
    });

    return {
      message: "Javob muvaffaqiyatli yangilandi",
      questionAnswer
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.questionAnswer.update({
      where: { id },
      data: {
        isactive: false
      }
    });

    return {
      message: "Javob muvaffaqiyatli o'chirildi"
    };
  }
}
