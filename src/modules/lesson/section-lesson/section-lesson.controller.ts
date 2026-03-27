import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SectionLessonService } from './section-lesson.service';
import { CreateSectionLessonDto } from './dto/create-section-lesson.dto';
import { UpdateSectionLessonDto } from './dto/update-section-lesson.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('section-lesson')
export class SectionLessonController {
  constructor(private readonly sectionLessonService: SectionLessonService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createSectionLessonDto: CreateSectionLessonDto) {
    return this.sectionLessonService.create(createSectionLessonDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('all')
  findAll() {
    return this.sectionLessonService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('archived')
  findAllArxiv() {
    return this.sectionLessonService.findAllArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sectionLessonService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSectionLessonDto: UpdateSectionLessonDto) {
    return this.sectionLessonService.update(+id, updateSectionLessonDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sectionLessonService.remove(+id);
  }
}
