import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/core/database/database.service';
import * as bcrypt from 'bcrypt'
import { UserRole } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) { }


  async findAll() {
    return await this.prisma.users.findMany({
      where: { role: UserRole.STUDENT }
    });
  }

  async findAllTeachers() {
    return await this.prisma.users.findMany({
      where: {
        role: {
          in: [UserRole.MENTOR, UserRole.ASSISTANT]
        }
      }
    });
  }

  async findOne(id: number) {
    const checkId = await this.prisma.users.findFirst({
      where: {
        id,
        role: {
          in: [UserRole.MENTOR, UserRole.STUDENT, UserRole.ASSISTANT]
        }
      }
    })
    if (!checkId) {
      throw new NotFoundException("Bunday foydalanuvchi mavjud emas")
    }
    return {
      data: checkId
    }
  }

  async showUser(id: number) {
    const user = await this.prisma.users.findFirst({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  async update(id: number, payload: UpdateUserDto, file?: string) {
    this.findOne(id)
    const data = { ...payload }
    if (file) {
      data['image'] = file
    }

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10)
    }

    if (data.email) {
      const checkEmail = await this.prisma.users.findUnique({
        where: { email: payload.email }
      });
      if (checkEmail) {
        throw new ConflictException("Bunday email mavjud");
      }
    }

    const updatedData = await this.prisma.users.update({
      where: { id },
      data: data
    });

    return {
      message: "Foydalanuvchi muvaffaqiyatli yangilandi",
      data: updatedData
    }
  }

  async remove(id: number) {
    this.findOne(id)
    return await this.prisma.users.delete({
      where: { id }
    });
  }
}
