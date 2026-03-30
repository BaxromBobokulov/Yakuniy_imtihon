import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UseGuards, Req } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('lesson')
export class LessonController {
  constructor(private readonly lessonService: LessonService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: "string", example: "Dars mavzusi" },
        about: { type: "string", example: "Bu dars haqida" },
        video: { type: "string", format: "binary" },
        sectionId: { type: "number", example: 1 },
      }
    }
  })
  @UseInterceptors(FileInterceptor("video", {
    storage: diskStorage({
      destination: "src/media",
      filename: (req, file, cb) => {
        const filename = Date.now() + "." + file.mimetype.split("/")[1]
        cb(null, filename)
      }
    })
  }))
  @Post()
  create(
    @Body() payload: CreateLessonDto,
    @UploadedFile() file: Express.Multer.File) {
    return this.lessonService.create(payload, file.filename);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}, ${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT, UserRole.STUDENT)
  @Get('getLessonBySectionId/:sectionId')
  findLessonsBySectionId(@Param('sectionId') sectionId: string, @Req() req: Request) {
    return this.lessonService.findLessonsBySectionId(+sectionId, req);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR} , ${UserRole.ASSISTANT} ,${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ASSISTANT, UserRole.MENTOR, UserRole.STUDENT)
  @Get(':sectionId/getLesson')
  getLessonById(
    @Req() req: Request,
    @Param('sectionId') sectionId: string
  ) {
    return this.lessonService.getLessonById(req, +sectionId);
  }


  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.lessonService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArchived() {
    return this.lessonService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lessonService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: "string", example: "Dars mavzusi" },
        about: { type: "string", example: "Bu dars haqida" },
        video: { type: "string", format: "binary" },
        sectionId: { type: "number", example: 1 },
      }
    }
  })
  @UseInterceptors(FileInterceptor("video", {
    storage: diskStorage({
      destination: "src/media",
      filename: (req, file, cb) => {
        const filename = Date.now() + "." + file.mimetype.split("/")[1]
        cb(null, filename)
      }
    })
  }))
  @Patch(':id')
  update(@Param('id') id: string, @Body() payload: UpdateLessonDto, @UploadedFile() file: Express.Multer.File) {
    return this.lessonService.update(+id, payload, file.filename);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lessonService.remove(+id);
  }
}
