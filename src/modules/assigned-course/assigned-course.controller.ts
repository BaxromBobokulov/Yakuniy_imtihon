import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { AssignedCourseService } from './assigned-course.service';
import { CreateAssignedCourseDto } from './dto/create-assigned-course.dto';
import { UpdateAssignedCourseDto } from './dto/update-assigned-course.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('assigned-course')
export class AssignedCourseController {
  constructor(private readonly assignedCourseService: AssignedCourseService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.STUDENT)
  @Post()
  create(
    @Body() payload: CreateAssignedCourseDto,
    @Req() req: Request) {
    return this.assignedCourseService.create(payload, +req['user'].id);
  }


  @ApiOperation({
    summary: `${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @Get('myAll')
  findMyall(@Req() req: Request) {
    return this.assignedCourseService.getAllMy(+req['user'].id);
  }


  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('all')
  findAll() {
    return this.assignedCourseService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.assignedCourseService.findArxiv();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assignedCourseService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAssignedCourseDto: UpdateAssignedCourseDto) {
    return this.assignedCourseService.update(+id, updateAssignedCourseDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.STUDENT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assignedCourseService.remove(+id);
  }
}
