import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHomeworkDto } from './dto/create-homework.dto';
import { UpdateHomeworkDto } from './dto/update-homework.dto';
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class HomeworkService {
  constructor(private prisma: PrismaService) { }
  async create(payload: CreateHomeworkDto, file: string) {
    const lessonId = Number(payload.lessonId);
    const checkLesson = await this.prisma.lesson.findUnique({
      where: {
        id: lessonId
      }
    });

    if (!checkLesson) {
      throw new NotFoundException('Bunday dars mavjud emas');
    }

    const homework = await this.prisma.homework.create({
      data: {
        task: payload.task,
        lessonId: lessonId,
        file
      }
    });

    return {
      message: "Uyga vazifa muvaffaqiyatli yaratildi",
      homework
    }
  }

  async findAll() {
    return await this.prisma.homework.findMany({
      where: {
        isactive: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.homework.findMany({
      where: {
        isactive: false
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.homework.findUnique({
      where: {
        id,
        isactive: true
      }
    });
    if (!checkId) {
      throw new NotFoundException('Bunday uyga vazifa topilmadi');
    }
    return checkId;
  }

  async update(id: number, payload: UpdateHomeworkDto, file?: string) {
    const data = { ...payload }
    await this.findOne(id)

    if (payload.lessonId) {
      const checkLesson = await this.prisma.lesson.findUnique({
        where: {
          id: Number(payload.lessonId)
        }
      });

      if (!checkLesson) {
        throw new NotFoundException('Bunday dars mavjud emas');
      }

      data.lessonId = Number(payload.lessonId)
    }

    if (file) {
      data['file'] = file
    }

    const homework = await this.prisma.homework.update({
      where: {
        id
      },
      data
    });

    return {
      message: "Uyga vazifa muvaffaqiyatli yangilandi",
      homework
    }
  }

  async remove(id: number) {
    await this.findOne(id)
    await this.prisma.homework.update({
      where: {
        id
      },
      data: {
        isactive: false
      }
    });
    return {
      message: "Uyga vazifa muvaffaqiyatli o'chirildi"
    }
  }


  async findHomeworkBySectionId(req: Request, sectionId: number) {
    const checkSection = await this.prisma.sectionLesson.findUnique({
      where: {
        id: sectionId,
        isactive: true
      }
    });

    const userId = req['user'].id

    let checkUserId = await this.prisma.lesson.findFirst({
      select: {
        section: {
          select: {
            course: {
              select: {
                purchasedCourses: {
                  select: {
                    userId: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (checkUserId!.section.course.purchasedCourses.length > 0) {
      const isPurchased = checkUserId!.section.course.purchasedCourses.some(purchase => purchase.userId === userId);
      if (!isPurchased) throw new NotFoundException("Siz ushbu bo'limga kirish huquqiga ega emassiz");
    }

    if (!checkSection) throw new NotFoundException("Bunday bo'lim mavjud emas");

    const homework = await this.prisma.homework.findMany({
      where: {
        lesson: {
          sectionId: sectionId
        }
      }
    });
    if (!homework) throw new NotFoundException("Bunday uyga vazifa mavjud emas");
    return homework;
  }
}