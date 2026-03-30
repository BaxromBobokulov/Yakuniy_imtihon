import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class LessonService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreateLessonDto, file: string) {
    const sectionId = Number(payload.sectionId);
    const checkSectionId = await this.prisma.sectionLesson.findUnique({ where: { id: sectionId, isactive: true } });
    if (!checkSectionId) {
      throw new NotFoundException('Bunday section topilmadi');
    }

    const createLesson = await this.prisma.lesson.create({
      data: {
        name: payload.name,
        sectionId: sectionId,
        about: payload.about,
        video: file
      },
    });

    return {
      message: 'Lesson muvaffaqiyatli yaratildi',
      data: createLesson
    }

  }

  async findAll() {
    return await this.prisma.lesson.findMany({ where: { isactive: true } });
  }

  async findAllArxiv() {
    return await this.prisma.lesson.findMany({ where: { isactive: false } });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.lesson.findUnique({ where: { id, isactive: true } });
    if (!checkId) {
      throw new NotFoundException('Bunday lesson topilmadi');
    }
    return checkId;
  }

  async update(id: number, payload: UpdateLessonDto, file: string) {
    await this.findOne(id);
    const data = { ...payload };

    if (payload.sectionId) {
      const sectionId = Number(payload.sectionId);
      const checkSectionId = await this.prisma.sectionLesson.findUnique({ where: { id: sectionId, isactive: true } });
      if (!checkSectionId) {
        throw new NotFoundException('Bunday section topilmadi');
      }
      data.sectionId = sectionId;
    }

    if (file) {
      data['video'] = file;
    }

    const updatedLesson = await this.prisma.lesson.update({
      where: { id },
      data,
    });

    return {
      message: 'Lesson muvaffaqiyatli yangilandi',
      data: updatedLesson
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.lesson.update({
      where: { id },
      data: { isactive: false },
    });

    return {
      message: 'Lesson muvaffaqiyatli o\'chirildi',
    };
  }



  async findLessonsBySectionId(sectionId: number, req: Request) {
    const userId = req['user'].id
    const checkSection_id = await this.prisma.sectionLesson.findFirst({
      where: {
        id: sectionId,
        isactive: true,

      }
    });


    if (!checkSection_id) throw new NotFoundException("Bunday section mavjud emas")

    const checkUserId = await this.prisma.lesson.findFirst({
      where: {
        sectionId: sectionId
      },
      select: {
        section: {
          select: {
            course: {
              select: {
                purchasedCourses: {
                  where: {
                    userId: userId
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!checkUserId) throw new NotFoundException("Siz ushbu darsni olish uchun ruxsatga ega emassiz")

    return await this.prisma.lesson.findMany({
      where: {
        sectionId: sectionId
      }
    });
  }


  async getLessonById(req: Request, sectionId: number) {
    const chechSectionId = await this.prisma.sectionLesson.findFirst({
      where: {
        id: sectionId,
        isactive: true
      }
    });

    if (!chechSectionId) throw new NotFoundException("Bunday section mavjud emas")

    const userId = req['user'].id;
    const lessonBySectionId  = await this.prisma.lesson.findFirst({
      where: {
        sectionId: sectionId,
        isactive: true
      }
    });

    if (!lessonBySectionId) throw new NotFoundException("Bunday dars mavjud emas")

    return lessonBySectionId;
  }
}
