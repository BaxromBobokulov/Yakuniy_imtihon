import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePurchasedCourseDto } from './dto/create-purchased-course.dto';
import { UpdatePurchasedCourseDto } from './dto/update-purchased-course.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class PurchasedCourseService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreatePurchasedCourseDto, userId: number) {
    const checkUserId = await this.prisma.users.findUnique({
      where: { id: userId },
    });
    if (!checkUserId) {
      throw new NotFoundException('Bunday user mavjud emas');
    }

    const courseId = Number(payload.courseId)
    const checkCourseId = await this.prisma.course.findUnique({
      where: { id: courseId },
    });
    if (!checkCourseId) {
      throw new NotFoundException('Bunday kurs mavjud emas');
    }

    const amount = Number(payload.amount)
    const createdPurchasedCourse = await this.prisma.purchasedCourse.create({
      data: {
        userId: userId,
        courseId: courseId,
        amount: amount,
        paidVia: payload.paidVia,
      },
    });

    return {
      message: 'Kurs muvaffaqiyatli sotib olindi',
      data: createdPurchasedCourse,
    }
  }

  async findAll() {
    return await this.prisma.purchasedCourse.findMany({
      where: {
        isactive: true,
      },
    });
  }

  async findAllArchived() {
    return await this.prisma.purchasedCourse.findMany({
      where: {
        isactive: false,
      },
    });
  }

  async findOne(id: number) {
    const purchasedCourse = await this.prisma.purchasedCourse.findUnique({
      where: { id, isactive: true },
    });
    if (!purchasedCourse) {
      throw new NotFoundException('Bunday sotib olingan kurs mavjud emas');
    }
    return purchasedCourse;
  }

  async update(id: number, payload: UpdatePurchasedCourseDto) {
    await this.findOne(id);

    if (payload.userId) {
      const checkUserId = await this.prisma.users.findUnique({
        where: { id: payload.userId, isactive: true },
      });
      if (!checkUserId) {
        throw new NotFoundException('Bunday user mavjud emas');
      }
    }

    if (payload.courseId) {
      const checkCourseId = await this.prisma.course.findUnique({
        where: { id: payload.courseId, isactive: true },
      });
      if (!checkCourseId) {
        throw new NotFoundException('Bunday kurs mavjud emas');
      }
    }

    const updatedPurchasedCourse = await this.prisma.purchasedCourse.update({
      where: { id, isactive: true },
      data: payload,
    });
    return {
      message: 'Sotib olingan kurs muvaffaqiyatli yangilandi',
      data: updatedPurchasedCourse,
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    const deletedPurchasedCourse = await this.prisma.purchasedCourse.update({
      where: { id },
      data: { isactive: false },
    });
    return {
      message: "Sotib olingan kurs muvaffaqiyatli o'chirildi",
    };
  }

  async showMyPurchased(id: number) {
    return await this.prisma.purchasedCourse.findMany({
      where: { userId: id },
      select: {
        id: true,
        userId: true,
        course: {
          select: {
            name: true,
            about: true
          }
        }
      }
    })
  }

  async deleteMypurchased(id: number, selected_id: number) {
    const checkSelected_Id = await this.prisma.purchasedCourse.findFirst({
      where: {
        id: selected_id,
        userId: id
      }
    })

    if (!checkSelected_Id) {
      throw new NotFoundException("Bunday sotib olingan course mavjud emas")
    }
    await this.prisma.purchasedCourse.update({
      where: { id: selected_id },
      data: {
        isactive: false
      }
    })

    return {
      message: "Sizga tegishli sotib olingan kurs ochirildi"
    }
  }


  async updateMyPurchased(id: number, selected_id: number, payload: UpdatePurchasedCourseDto) {
    const checkSelected_Id = await this.prisma.purchasedCourse.findFirst({
      where: {
        id: selected_id,
        userId: id
      }
    })

    if (!checkSelected_Id) {
      throw new NotFoundException("Bunday sotib olingan course mavjud emas")
    }
    await this.prisma.purchasedCourse.update({
      where: { id: selected_id },
      data: payload
    })
  }
}


