import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, ConflictException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { loginDto } from './dto/login-auth';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { TeacherAuthDto } from './dto/teachers-dto';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        fullName: { type: "string", example: "Mahmud" },
        phone: { type: "string", example: "+9981234567" },
        password: { type: "string", example: "Salom12!" },
        email: { type: "string", example: "mahmud@gmail.com" },
        image: { type: "string", format: "binary" }
      }
    }
  })

  @UseInterceptors(FileInterceptor("image", {
    storage: diskStorage({
      destination: "src/media",
      filename: (req, file, cb) => {
        const filename = Date.now() + "." + file.mimetype.split("/")[1]
        cb(null, filename)
      }
    })
  }))

  @Post('register')
  async register(
    @Body() payload: CreateAuthDto,
    @UploadedFile() file: Express.Multer.File) {
    try {
      return await this.authService.register(payload, file.filename);
    } catch (error) {
      throw error
    }
  }

  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        fullName: { type: "string", example: "Mahmud" },
        phone: { type: "string", example: "+9981234567" },
        password: { type: "string", example: "Salom12!" },
        email: { type: "string", example: "mahmud@gmail.com" },
        role: {
          type: "string",
          enum: [UserRole.ASSISTANT, UserRole.MENTOR, UserRole.ADMIN],
          default: UserRole.ASSISTANT,
          description: "Faqat ro'yxatdagilardan birini tanlang"
        },
        image: { type: "string", format: "binary" }
      }
    }
  })

  @UseInterceptors(FileInterceptor("image", {
    storage: diskStorage({
      destination: "src/media",
      filename: (req, file, cb) => {
        const filename = Date.now() + "." + file.mimetype.split("/")[1]
        cb(null, filename)
      }
    })
  }))

  @ApiBearerAuth()
  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('register/teachers')
  registerTeacher(
    @Body() payload: TeacherAuthDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.authService.registerTeacher(payload, file.filename)
  }



  @Post('login')
  login(@Body() payload: loginDto) {
    return this.authService.login(payload);
  }

}
