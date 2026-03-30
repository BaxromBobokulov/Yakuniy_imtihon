import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { PrismaService } from 'src/core/database/database.service';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class QuestionService {
  constructor(private prisma: PrismaService) { }

  async create(payload: CreateQuestionDto, file: string, userId: number) {
    const courseId = Number(payload.courseId);

    const checkCourse = await this.prisma.course.findUnique({
      where: {
        id: courseId,
        isactive: true
      }
    });

    if (!checkCourse) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }

    const question = await this.prisma.question.create({
      data: {
        text: payload.text,
        file,
        courseId,
        userId,
        read: false
      }
    });

    return {
      message: "Savol muvaffaqiyatli yuborildi",
      question
    };
  }

  async findAll() {
    return await this.prisma.question.findMany({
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
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        questionAnswers: true
      }
    });
  }

  async findAllArxiv() {
    return await this.prisma.question.findMany({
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
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        questionAnswers: true
      }
    });
  }

  async findMyCourseQuestions(courseId: number) {
    return await this.prisma.question.findMany({
      where: {
        courseId,
        isactive: true
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          }
        },
        questionAnswers: {
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
              }
            }
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.question.findUnique({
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
        course: {
          select: {
            id: true,
            name: true,
          }
        },
        questionAnswers: {
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
              }
            }
          }
        }
      }
    });

    if (!checkId) {
      throw new NotFoundException('Bunday savol topilmadi');
    }

    return checkId;
  }

  async markAsRead(id: number) {
    await this.findOne(id);

    const question = await this.prisma.question.update({
      where: { id },
      data: {
        read: true,
        readAt: new Date()
      }
    });

    return {
      message: "Savol o'qildi deb belgilandi",
      question
    };
  }

  async update(id: number, payload: UpdateQuestionDto, file?: string) {
    await this.findOne(id);
    const data: any = { ...payload };

    if (payload.courseId) {
      const courseId = Number(payload.courseId);
      const checkCourse = await this.prisma.course.findUnique({
        where: {
          id: courseId,
          isactive: true
        }
      });

      if (!checkCourse) {
        throw new NotFoundException('Bunday kurs topilmadi');
      }

      data.courseId = courseId;
    }

    if (file) {
      data['file'] = file;
    }

    const question = await this.prisma.question.update({
      where: { id },
      data
    });

    return {
      message: "Savol muvaffaqiyatli yangilandi",
      question
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.question.update({
      where: { id },
      data: {
        isactive: false
      }
    });

    return {
      message: "Savol muvaffaqiyatli o'chirildi"
    };
  }

  async findAllByCourseId(courseId: number, req: Request) {

    const checkCourseId = await this.prisma.course.findUnique({
      where: {
        id: courseId,
        isactive: true
      }
    });

    if (!checkCourseId) {
      throw new NotFoundException('Bunday kurs topilmadi');
    }
    const userId = req['user'].id;

    const checkUserId = await this.prisma.question.findFirst({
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
    });

    console.log(checkUserId);
    // if (!checkUserId) {
    //   throw new NotFoundException('Siz bu kursni sotib olmagansiz');
    // }

    return await this.prisma.question.findMany({
      where: {
        courseId,
        isactive: true
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          }
        },
        questionAnswers: {
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
              }
            }
          }
        }
      }
    });
  }
}
