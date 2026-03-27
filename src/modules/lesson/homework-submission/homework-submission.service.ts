import { Injectable } from '@nestjs/common';
import { CreateHomeworkSubmissionDto } from './dto/create-homework-submission.dto';
import { UpdateHomeworkSubmissionDto } from './dto/update-homework-submission.dto';
import { PrismaService } from 'src/core/database/database.service';
import { HomeworkSubStatus } from '@prisma/client';

@Injectable()
export class HomeworkSubmissionService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateHomeworkSubmissionDto, file: string, userId: number) {
    const homeworkId = Number(payload.homeworkId);

    const checkHomework = await this.prisma.homework.findUnique({
      where: {
        id: homeworkId
      }
    });

    if (!checkHomework) {
      throw new Error('Bunday uyga vazifa mavjud emas');
    }

    const submission = await this.prisma.homeworkSubmission.create({
      data: {
        text: payload.text,
        file,
        reason: '',
        homeworkId,
        userId,
        status: HomeworkSubStatus.PENDING
      }
    });

    return {
      message: "Uyga vazifa muvaffaqiyatli yuborildi",
      submission
    }
  }

  async findAll() {
    return await this.prisma.homeworkSubmission.findMany({
      where: {
        isactive: true
      },
      include: {
        user: true,
        homework: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.homeworkSubmission.findMany({
      where: {
        isactive: false
      },
      include: {
        user: true,
        homework: true
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.homeworkSubmission.findUnique({
      where: {
        id,
        isactive: true
      },
      include: {
        user: true,
        homework: true
      }
    });
    return checkId;
  }

  async update(id: number, payload: UpdateHomeworkSubmissionDto, file?: string) {
    const data: any = { ...payload }
    await this.findOne(id);

    if (payload.homeworkId) {
      const checkHomework = await this.prisma.homework.findUnique({
        where: {
          id: Number(payload.homeworkId)
        }
      });

      if (!checkHomework) {
        throw new Error('Bunday uyga vazifa mavjud emas');
      }

      data.homeworkId = Number(payload.homeworkId);
    }

    if (file) {
      data['file'] = file;
    }

    const submission = await this.prisma.homeworkSubmission.update({
      where: {
        id
      },
      data
    });

    return {
      message: "Topshiriq muvaffaqiyatli yangilandi",
      submission
    }
  }

  async approve(id: number) {
    await this.findOne(id);

    const submission = await this.prisma.homeworkSubmission.update({
      where: { id },
      data: {
        status: HomeworkSubStatus.APPROVED,
        reason: ''
      }
    });

    return {
      message: "Topshiriq muvaffaqiyatli tasdiqlandi",
      submission
    }
  }

  async reject(id: number, reason: string) {
    await this.findOne(id);

    const submission = await this.prisma.homeworkSubmission.update({
      where: { id },
      data: {
        status: HomeworkSubStatus.REJECTED,
        reason
      }
    });

    return {
      message: "Topshiriq rad etildi",
      submission
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.homeworkSubmission.update({
      where: {
        id
      },
      data: {
        isactive: false
      }
    });
    return {
      message: "Topshiriq muvaffaqiyatli o'chirildi"
    }
  }
}
