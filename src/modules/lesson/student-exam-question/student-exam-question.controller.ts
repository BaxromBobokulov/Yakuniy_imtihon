import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { StudentExamQuestionService } from './student-exam-question.service';
import { CreateStudentExamQuestionDto } from './dto/create-student-exam-question.dto';
import { UpdateStudentExamQuestionDto } from './dto/update-student-exam-question.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('student-exam-question')
export class StudentExamQuestionController {
  constructor(private readonly studentExamQuestionService: StudentExamQuestionService) { }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Post()
  create(
    @Body() createStudentExamQuestionDto: CreateStudentExamQuestionDto,
    @Req() req: any) {
    return this.studentExamQuestionService.create(createStudentExamQuestionDto, req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.studentExamQuestionService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.studentExamQuestionService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('my-answers/:sectionLessonId')
  findMyAnswers(
    @Param('sectionLessonId') sectionLessonId: string,
    @Req() req: any) {
    return this.studentExamQuestionService.findByUserAndSection(req.user.id, +sectionLessonId);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentExamQuestionService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStudentExamQuestionDto: UpdateStudentExamQuestionDto) {
    return this.studentExamQuestionService.update(+id, updateStudentExamQuestionDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentExamQuestionService.remove(+id);
  }
}
