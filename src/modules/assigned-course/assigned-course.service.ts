import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAssignedCourseDto } from './dto/create-assigned-course.dto';
import { UpdateAssignedCourseDto } from './dto/update-assigned-course.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class AssignedCourseService {
  constructor(private readonly prisma: PrismaService) { }
  async create(payload: CreateAssignedCourseDto, userId: number) {

    const checkCourseid = await this.prisma.course.findUnique({
      where: {
        id: payload.courseId,
        isactive: true
      },
    });

    if (!checkCourseid) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }

    const checkUserId = await this.prisma.users.findUnique({
      where: { id: userId, isactive: true },
    });

    if (!checkUserId) {
      throw new NotFoundException('Bunday foydalanuvchi topilmadi');
    }


    const assignedCourse = await this.prisma.assignedCourse.create({
      data: {
        courseId: payload.courseId,
        userId
      },
    });
    return {
      message: "Kurs muvaffaqiyatli tayinlandi",
      data: assignedCourse
    }
  }

  async findAll() {
    return await this.prisma.assignedCourse.findMany({
      where: {
        isactive: true
      }
    });
  }

  async findArxiv() {
    return await this.prisma.assignedCourse.findMany({
      where: {
        isactive: false
      }
    });
  }

  async findOne(id: number) {
    const checkUserid = await this.prisma.assignedCourse.findUnique({
      where: {
        id,
        isactive: true
      },
    });
    if (!checkUserid) {
      throw new NotFoundException('Bunday foydalanuvchi topilmadi');
    }

    const checkCourseid = await this.prisma.assignedCourse.findUnique({
      where: {
        id,
        isactive: true
      },
    });
    if (!checkCourseid) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }

    const checkId = await this.prisma.assignedCourse.findUnique({
      where: {
        id,
        isactive: true
      },
    });
    if (!checkId) {
      throw new NotFoundException('Bunday tayinlangan kurs topilmadi');
    }

    return checkId;
  }

  async update(id: number, payload: UpdateAssignedCourseDto) {
    await this.findOne(id);
    if (payload.courseId) {
      const checkCourseid = await this.prisma.course.findUnique({
        where: { id: payload.courseId, isactive: true },
      });
      if (!checkCourseid) {
        throw new NotFoundException('Bunday kurs topilmadi');
      }
    }

    if (payload.userId) {
      const checkUserid = await this.prisma.users.findUnique({
        where: { id: payload.userId, isactive: true },
      });
      if (!checkUserid) {
        throw new NotFoundException('Bunday foydalanuvchi topilmadi');
      }
    }
    const updatedAssignedCourse = await this.prisma.assignedCourse.update({
      where: { id },
      data: {
        courseId: payload.courseId,
      },
    });

    return {
      message: "Tayinlangan kurs muvaffaqiyatli yangilandi",
      data: updatedAssignedCourse
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.assignedCourse.delete({
      where: { id },
    });
  }

  
  async getAllMy(id: number) {
    return await this.prisma.assignedCourse.findMany({
      where: { userId: id }
    })
  }

  
}
