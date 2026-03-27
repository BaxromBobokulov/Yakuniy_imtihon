import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ExamResultService } from './exam-result.service';
import { CreateExamResultDto } from './dto/create-exam-result.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('exam-result')
export class ExamResultController {
  constructor(private readonly examResultService: ExamResultService) { }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Post()
  create(
    @Body() createExamResultDto: CreateExamResultDto,
    @Req() req: any) {
    return this.examResultService.create(createExamResultDto, req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.examResultService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.examResultService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('my-results')
  findMyResults(@Req() req: any) {
    return this.examResultService.findMyResults(req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.examResultService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.examResultService.remove(+id);
  }
}
