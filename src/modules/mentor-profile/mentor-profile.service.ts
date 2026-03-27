import { ConflictException, Injectable } from '@nestjs/common';
import { CreateMentorProfileDto } from './dto/create-mentor-profile.dto';
import { UpdateMentorProfileDto } from './dto/update-mentor-profile.dto';
import * as bcrypt from 'bcrypt'
import { PrismaService } from 'src/core/database/database.service';

@Injectable()
export class MentorProfileService {
  constructor(
    private prisma: PrismaService) { }
  async create(payload: CreateMentorProfileDto, userId: number) {
    const checkExistProfile = await this.prisma.mentorProfile.findFirst({
      where: { userId }
    })

    if (checkExistProfile) throw new ConflictException("Sizda allaqachon profile mavjud")
    const createdProfile = await this.prisma.mentorProfile.create({
      data: {
        ...payload,
        userId
      }
    })

    return {
      message: "Menter profile muvaffaqiyatli yaratildi",
      data: createdProfile
    }
  }

  async findAll() {
    return await this.prisma.mentorProfile.findMany({
      select: {
        telegram: true,
        instagram: true,
        linkedin: true,
        facebook: true,
        github: true,
        website: true,
        user: {
          select: {
            id: true,
            email: true,
            fullName: true
          }
        }
      }
    });
  }


  async findOne(id: number) {
    const checkId = await this.prisma.mentorProfile.findFirst({
      where: {
        userId: id,
      }
    });
    if (!checkId) {
      throw new ConflictException("Bunday mentor profile mavjud emas ")
    }

    const creatProfile = await this.prisma.mentorProfile.findFirst({
      where: {
        userId: id,
      },
      select: {
        about: true,
        job: true,
        experience: true,
        telegram: true,
        instagram: true,
        user: {
          select: {
            fullName: true,
            email: true,
            phone: true,
            image: true,
            role: true
          }
        }
      }
    });
    return creatProfile
  }


  async update(id: number, payload: UpdateMentorProfileDto) {
    await this.findOne(id);
    return await this.prisma.mentorProfile.updateMany({
      where: { userId: id },
      data: payload
    });
  }


  async remove(id: number) {
    await this.findOne(id);
    const removedProfile = await this.prisma.mentorProfile.updateMany({
      where: { userId: id },
      data: {
        isavailable: false
      }
    });

    return {
      message : "Profile muvaffaqilyatli o'chirildi"
    }
  }
}
