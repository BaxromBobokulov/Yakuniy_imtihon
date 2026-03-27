import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { LessonViewService } from './lesson-view.service';
import { CreateLessonViewDto } from './dto/create-lesson-view.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('lesson-view')
export class LessonViewController {
  constructor(private readonly lessonViewService: LessonViewService) { }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Post()
  create(
    @Body() createLessonViewDto: CreateLessonViewDto,
    @Req() req: any) {
    return this.lessonViewService.create(createLessonViewDto, req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.lessonViewService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('my-views')
  findMyViews(@Req() req: any) {
    return this.lessonViewService.findMyViews(req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lessonViewService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lessonViewService.remove(+id);
  }
}
