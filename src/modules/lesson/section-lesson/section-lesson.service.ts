import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSectionLessonDto } from './dto/create-section-lesson.dto';
import { UpdateSectionLessonDto } from './dto/update-section-lesson.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class SectionLessonService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreateSectionLessonDto) {
    const courseId = Number(payload.courseId);
    const checkCourseId = await this.prisma.course.findUnique({
      where: { id: courseId, isactive: true },
    });

    if (!checkCourseId) throw new NotFoundException("Bunday coruse mavjud emas")

    const createdSection = await this.prisma.sectionLesson.create({
      data: {
        courseId,
        name: payload.name,
      },
      select: {
        courseId: true,
        name: true,
        course: {
          select: {
            name: true,
            about: true,
            price: true
          }
        }
      }
    })

    return {
      message: "Section muvaffaqiyatli yaratildi",
      data: createdSection
    }

  }

  async findAll() {
    return await this.prisma.sectionLesson.findMany({
      where: { isactive: true },
      select: {
        courseId: true,
        name: true,
        course: {
          select: {
            name: true,
            about: true,
            price: true
          }
        }
      }
    })
  }

  async findAllArxiv() {
    return await this.prisma.sectionLesson.findMany({
      where: { isactive: false },
      select: {
        courseId: true,
        name: true,
        course: {
          select: {
            name: true,
            about: true,
            price: true
          }
        }
      }
    })
  }

  async findOne(id: number) {
    const checkId = await this.prisma.sectionLesson.findFirst({
      where: { id, isactive: true },
      select: {
        courseId: true,
        name: true,
        course: {
          select: {
            name: true,
            about: true,
            price: true
          }
        }
      }

    })

    if (!checkId) throw new NotFoundException("Bunday section mavjud emas")
    return checkId
  }

  async update(id: number, payload: UpdateSectionLessonDto) {
    await this.findOne(id)
    const data = { ...payload }
    if (payload.courseId) {
      const courseId = Number(payload.courseId);
      const checkCourseId = await this.prisma.course.findUnique({
        where: { id: courseId, isactive: true },
      });

      if (!checkCourseId) throw new NotFoundException("Bunday coruse mavjud emas")

      data['courseId'] = courseId
    }

    const updatedSection = await this.prisma.sectionLesson.update({
      where: { id },
      data
    });

    return {
      message: "Section muvaffaqiyatli yangilandi",
      data: updatedSection
    }
  }

  async remove(id: number) {
    await this.findOne(id)
    await this.prisma.sectionLesson.update({
      where: { id },
      data: {
        isactive: false
      }
    });
    return {
      message: "Section muvaffaqiyatli o'chirildi"
    };
  }
}
