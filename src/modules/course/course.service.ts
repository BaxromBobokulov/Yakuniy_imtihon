import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/core/database/database.service';
import { PublishedDto } from './dto/published-dto';

@Injectable()
export class CourseService {
  constructor(private readonly prisma: PrismaService) { }
  async create(payload: CreateCourseDto, file: string, banner: string) {
    const mentorId = Number(payload.mentorId)
    const categoryId = Number(payload.categoryId)
    const checkMentor = await this.prisma.users.findFirst({
      where: { id: mentorId, isactive: true }
    });

    if (!checkMentor) {
      return {
        message: "Bunday mentor mavjud emas"
      }
    }

    const checkCategoryId = await this.prisma.courseCategory.findUnique({
      where: { id: categoryId }
    });
    if (!checkCategoryId) {
      return {
        message: "Bunday course category mavjud emas"
      }
    }

    const createdCourse = await this.prisma.course.create({
      data: {
        name: payload.name,
        about: payload.about,
        price: payload.price,
        level: payload.level,
        mentor: { connect: { id: mentorId } },
        category: { connect: { id: categoryId } },
        introVideo: file,
        banner
      }
    });

    return {
      message: "Course muvaffaqiyatli yaratildi",
      data: createdCourse
    };
  }

  async findAll() {
    return await this.prisma.course.findMany({
      where: {
        isactive: true
      }
    });
  }

  async findAllPublished() {
    return await this.prisma.course.findMany({
      where: {
        published: true,
        isactive: true
      }
    })
  }

  async findOne(id: number) {
    const checkId = await this.prisma.course.findUnique({
      where: {
        id,
        isactive: true
      }
    });
    if (!checkId) {
      throw new NotFoundException("Bunday course mavjud emas")
    }
    return checkId;
  }

  async update(id: number, payload: UpdateCourseDto, file?: string | null, banner?: string | null) {

    const { mentorId, categoryId, introVideo, ...data } = payload as any

    const checkedMentorId = Number(mentorId)
    const checkedCategoryId = Number(categoryId)

    const checkCourse = await this.prisma.course.findUnique({ where: { id, isactive: true } })
    if (!checkCourse) return { message: "Bunday course mavjud emas" }

    if (mentorId) {
      const checkMentor = await this.prisma.users.findFirst({ where: { id: checkedMentorId, isactive: true } })
      console.log(checkMentor)
      if (!checkMentor) return { message: "Bunday mentor mavjud emas" }
      data['mentorId'] = checkedMentorId
    }

    if (categoryId) {
      const checkCategory = await this.prisma.courseCategory.findUnique({ where: { id: checkedCategoryId, isactive: true } })
      if (!checkCategory) return { message: "Bunday course category mavjud emas" }
      data['categoryId'] = checkedCategoryId
    }

    if (file) data['introVideo'] = file
    if (banner) data['banner'] = banner

    const updatedCourse = await this.prisma.course.update({ where: { id, isactive: true }, data })

    return { message: "Course muvaffaqiyatli yangilandi", data: updatedCourse }
  }

  async updatePublished(id: number) {
    await this.findOne(id)
    const publishedCourse = await this.prisma.course.update({
      where: { id, isactive: true },
      data: { published: true }
    })

    return {
      message: "Course muvaffaqiyatli tekshirildi",
      data: publishedCourse
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.course.update({
      where: { id },
      data: { isactive: false }
    });
    return {
      message: "Course muvaffaqiyatli o'chirildi"
    };
  }
}
