import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, Req } from '@nestjs/common';
import { QuestionAnswerService } from './question-answer.service';
import { CreateQuestionAnswerDto } from './dto/create-question-answer.dto';
import { UpdateQuestionAnswerDto } from './dto/update-question-answer.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiBearerAuth()
@Controller('question-answer')
export class QuestionAnswerController {
  constructor(private readonly questionAnswerService: QuestionAnswerService) { }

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
        text: { type: "string", example: "Bu mavzuni kengroq tushuntirish uchun rasmiy hujjatlarni ko'rishingiz mumkin" },
        questionId: { type: "number", example: 1 },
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
    @Body() createQuestionAnswerDto: CreateQuestionAnswerDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any) {
    return this.questionAnswerService.create(createQuestionAnswerDto, file?.filename, req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.questionAnswerService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.questionAnswerService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questionAnswerService.findOne(+id);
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
        text: { type: "string", example: "Bu mavzuni kengroq tushuntirish uchun rasmiy hujjatlarni ko'rishingiz mumkin" },
        questionId: { type: "number", example: 1 },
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
  update(
    @Param('id') id: string,
    @Body() updateQuestionAnswerDto: UpdateQuestionAnswerDto,
    @UploadedFile() file: Express.Multer.File) {
    return this.questionAnswerService.update(+id, updateQuestionAnswerDto, file?.filename);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.questionAnswerService.remove(+id);
  }
}
