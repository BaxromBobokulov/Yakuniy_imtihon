import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class RatingService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreateRatingDto) {
    const userId = Number(payload.userId);
    const courseId = Number(payload.courseId);

    const checkUserId = await this.prisma.users.findUnique({ where: { id: userId, isactive: true } });
    if (!checkUserId) {
      throw new NotFoundException('Bunday foydalanuvchi topilmadi');
    }
    const checkCourseId = await this.prisma.course.findUnique({ where: { id: courseId, isactive: true } });
    if (!checkCourseId) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }
    const createRating = await this.prisma.rating.create({
      data: {
        userId,
        courseId,
        rate: payload.rate,
        comment: payload.comment,
      },
    });

    return {
      message: 'Rating muvaffaqiyatli yaratildi',
      data: createRating
    }
  }

  async findAll() {
    return await this.prisma.rating.findMany({
      where: { isactive: true },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        course: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.rating.findUnique({
      where: { id, isactive: true },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        course: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    if (!checkId) {
      throw new NotFoundException('Bunday rating topilmadi');
    }
    return checkId;
  }

  async findAllMine(userId: number) {
    return await this.prisma.rating.findMany({
      where: { isactive: true, userId },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        course: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findAllArxiv() {
    return await this.prisma.rating.findMany({
      where: { isactive: false },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        course: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async update(id: number, payload: UpdateRatingDto) {
    await this.findOne(id);
    const data = { ...payload }

    if (payload.userId) {
      const userId = Number(payload.userId);
      const checkUserId = await this.prisma.users.findUnique({ where: { id: userId, isactive: true } });
      if (!checkUserId) {
        throw new NotFoundException('Bunday foydalanuvchi topilmadi');
      }

      data['userId'] = userId;
    }

    if (payload.courseId) {
      const courseId = Number(payload.courseId);
      const checkCourseId = await this.prisma.course.findUnique({ where: { id: courseId, isactive: true } });
      if (!checkCourseId) {
        throw new NotFoundException('Bunday kurs topilmadi');
      }
      data['courseId'] = courseId;
    }

    const updatedRating = await this.prisma.rating.update({
      where: { id },
      data,
    });

    return {
      message: 'Rating muvaffaqiyatli yangilandi',
      data: updatedRating
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.rating.update({
      where: { id },
      data: { isactive: false },
    });
    return {
      message: 'Rating muvaffaqiyatli o\'chirildi',
    };
  }

  async removeMine(id: number, userId: number) {
    await this.findOne(id);
    const checkId = this.prisma.rating.update({
      where: { id, userId },
      data: { isactive: false },
    });

    if (!checkId) {
      throw new NotFoundException('Bunday rating topilmadi');
    }

    return {
      message: 'Rating muvaffaqiyatli o\'chirildi',
    };
  }


  async updateMine(id: number, userId: number, payload: UpdateRatingDto) {
    await this.findOne(id);
    const data = { ...payload }

    if (payload.userId) {
      const userId = Number(payload.userId);
      const checkUserId = await this.prisma.users.findUnique({ where: { id: userId, isactive: true } });
      if (!checkUserId) {
        throw new NotFoundException('Bunday foydalanuvchi topilmadi');
      }

      data['userId'] = userId;
    }

    if (payload.courseId) {
      const courseId = Number(payload.courseId);
      const checkCourseId = await this.prisma.course.findUnique({ where: { id: courseId, isactive: true } });
      if (!checkCourseId) {
        throw new NotFoundException('Bunday kurs topilmadi');
      }
      data['courseId'] = courseId;
    }

    const updatedRating = await this.prisma.rating.update({
      where: {
        id,
        userId
      },
      data,
    });

    if (!updatedRating) {
      throw new NotFoundException('Bunday rating topilmadi');
    }

    return {
      message: 'Rating muvaffaqiyatli yangilandi',
      data: updatedRating
    };
  }
}
