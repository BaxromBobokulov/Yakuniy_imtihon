import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { CourseLevel, UserRole } from '@prisma/client';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';
import { PublishedDto } from './dto/published-dto';

@ApiBearerAuth()
@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: "string", example: "NestJS kursi" },
        about: { type: "string", example: "Bu kurs haqida" },
        price: { type: "number", example: 100000 },
        level: {
          type: "string",
          enum: Object.values(CourseLevel),
          default: CourseLevel.BEGINNER,
          description: "Kurs darajasini tanlang"
        },
        mentorId: { type: "number", example: 1 },
        categoryId: { type: "number", example: 1 },
        banner: { type: "string", format: "binary" },
        introvideo: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'banner', maxCount: 1 },
        { name: 'introvideo', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: "src/media/course",
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            const filename = uniqueSuffix + "." + file.mimetype.split("/")[1];
            cb(null, filename);
          }
        })
      }
    )
  )
  @Post()
  create(
    @Body() payload: CreateCourseDto,
    @UploadedFiles()
    files: {
      banner?: Express.Multer.File[];
      introvideo?: Express.Multer.File[];
    }
  ) {
    const bannerPath = files?.banner?.[0]?.path || '';
    const videoPath = files?.introvideo?.[0]?.path || '';

    return this.courseService.create(payload, videoPath, bannerPath);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch('published/:id')
  updatePublished(
    @Param('id') id: string,
  ) {
    return this.courseService.updatePublished(+id)
  }


  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.STUDENT} , ${UserRole.MENTOR}, ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.STUDENT, UserRole.ASSISTANT, UserRole.MENTOR)
  @Get('allPublished')
  findAllPublished() {
    return this.courseService.findAllPublished();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.courseService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.courseService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: "string", example: "NestJS kursi" },
        about: { type: "string", example: "Bu kurs haqida" },
        price: { type: "number", example: 100000 },
        level: {
          type: "string",
          enum: Object.values(CourseLevel),
          description: "Kurs darajasini tanlang"
        },
        mentorId: { type: "number", example: 1 },
        categoryId: { type: "number", example: 1 },
        banner: { type: "string", format: "binary" },
        introVideo: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'banner', maxCount: 1 },
        { name: 'introVideo', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: "src/media/course",
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            const filename = uniqueSuffix + "." + file.mimetype.split("/")[1];
            cb(null, filename);
          }
        })
      }
    )
  )
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() payload: UpdateCourseDto,
    @UploadedFiles()
    files: {
      banner?: Express.Multer.File[];
      introVideo?: Express.Multer.File[];
    }
  ) {
    const bannerPath = files?.banner?.[0]?.path || null;
    const videoPath = files?.introVideo?.[0]?.path || null;

    return this.courseService.update(+id, payload, videoPath, bannerPath);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.courseService.remove(+id);
  }
}
