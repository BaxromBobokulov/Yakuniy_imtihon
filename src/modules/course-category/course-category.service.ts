import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { UpdateCourseCategoryDto } from './dto/update-course-category.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class CourseCategoryService {
  constructor(private readonly prisma: PrismaService) { }
  async create(payload: CreateCourseCategoryDto) {
    const createdCourseCategory = await this.prisma.courseCategory.create({
      data: payload
    });

    return {
      message: "Course category muvaffaqiyatli yaratildi",
      data: createdCourseCategory
    };
  }

  async findAll() {
    return await this.prisma.courseCategory.findMany();
  }

  async findOne(id: number) {
    const courseCategory = await this.prisma.courseCategory.findUnique({
      where: { id }
    });
    if (!courseCategory) {
      throw new NotFoundException("Bunday course category mavjud emas")
    } 
    return courseCategory;
  } 

  async update(id: number, updateCourseCategoryDto: UpdateCourseCategoryDto) {
    await this.findOne(id);
    const updatedCourseCategory = await this.prisma.courseCategory.update({
      where: { id },
      data: updateCourseCategoryDto
    });
    return {
      message: "Course category muvaffaqiyatli yangilandi",
      data: updatedCourseCategory
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    const deletedCourseCategory = await this.prisma.courseCategory.delete({
      where: { id }
    });
    return {
      message: "Course category muvaffaqiyatli o'chirildi",
      data: deletedCourseCategory
    };
  }
}
