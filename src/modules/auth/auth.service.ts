import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { loginDto } from './dto/login-auth';
import { PrismaService } from 'src/core/database/database.service';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { TeacherAuthDto } from './dto/teachers-dto';


@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private jwt: JwtService) { }
  async register(payload: CreateAuthDto, filename: string) {
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const checkEmail = await this.prisma.users.findUnique({
      where: { email: payload.email }
    });
    if (checkEmail) {
      throw new ConflictException("Bunday email mavjud");
    }
    const createdUser = await this.prisma.users.create({
      data: {
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        password: hashedPassword,
        image: filename
      }
    });
    return {
      message: "Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi",
      auth_token: this.jwt.sign({ id: createdUser.id, role: createdUser.role }),
      data: createdUser
    };
  }

  async registerTeacher(payload: TeacherAuthDto, filename: string) {
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const checkEmail = await this.prisma.users.findUnique({
      where: { email: payload.email }
    });
    if (checkEmail) {
      throw new ConflictException("Bunday email mavjud");
    }
    const createdUser = await this.prisma.users.create({
      data: {
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        password: hashedPassword,
        image: filename,
        role: payload.role
      }
    });

    return {
      message: "Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi",
      auth_token: this.jwt.sign({ id: createdUser.id, role: createdUser.role }),
      data: createdUser
    };
  }

  async login(payload: loginDto) {
    const checkEmail = await this.prisma.users.findUnique({
      where: { email: payload.email }
    })

    if (!checkEmail) throw new BadRequestException("Noto'g'ri email kiritdingiz")

    if(checkEmail.fullName !== payload.fullName) throw new BadRequestException("Noto'g'ri ism kiritdingiz")

    const checkPass = await bcrypt.compare(payload.password, checkEmail.password)
    if(!checkPass) throw new BadRequestException("Noto'g'ri parol kiritdingiz")

    return {
      message : "Muvaffaqiyatli tizimga kirildi",
      auth_token: this.jwt.sign({ id: checkEmail.id, role: checkEmail.role })
    }
  }
}
