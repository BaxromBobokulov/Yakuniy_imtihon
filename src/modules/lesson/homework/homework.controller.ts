import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, Req } from '@nestjs/common';
import { HomeworkService } from './homework.service';
import { CreateHomeworkDto } from './dto/create-homework.dto';
import { UpdateHomeworkDto } from './dto/update-homework.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiBearerAuth()
@Controller('homework')
export class HomeworkController {
  constructor(private readonly homeworkService: HomeworkService) { }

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
        file: { type: "string", format: "binary" },
        task: { type: "string", example: "Uyga vazifa" },
        lessonId: { type: "number", example: 1 },
      }
    }
  })
  @UseInterceptors(FileInterceptor("file", {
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
    @Body() payload: CreateHomeworkDto,
    @UploadedFile() file: Express.Multer.File) {
    return this.homeworkService.create(payload, file.filename);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.homeworkService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR} , ${UserRole.ASSISTANT} ,${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ASSISTANT, UserRole.MENTOR, UserRole.STUDENT)
  @Get(':sectionId/all')
  findHomeworkBySectionId(
    @Req() req: Request,
    @Param('sectionId') sectionId: string
  ) {
    return this.homeworkService.findHomeworkBySectionId(req, +sectionId);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.homeworkService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.homeworkService.findOne(+id);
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
        file: { type: "string", format: "binary" },
        task: { type: "string", example: "Dars haqida eslatma" },
        lessonId: { type: "number", example: 1 },
      }
    }
  })
  @UseInterceptors(FileInterceptor("file", {
    storage: diskStorage({
      destination: "src/media",
      filename: (req, file, cb) => {
        const filename = Date.now() + "." + file.mimetype.split("/")[1]
        cb(null, filename)
      }
    })
  }))
  @Patch(':id')
  update(@Param('id') id: string,
    @Body() updateHomeworkDto: UpdateHomeworkDto,
    @UploadedFile() file: Express.Multer.File) {
    return this.homeworkService.update(+id, updateHomeworkDto, file?.filename);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.homeworkService.remove(+id);
  }
}
