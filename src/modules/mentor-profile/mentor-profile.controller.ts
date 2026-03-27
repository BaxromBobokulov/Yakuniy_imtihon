import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { MentorProfileService } from './mentor-profile.service';
import { CreateMentorProfileDto } from './dto/create-mentor-profile.dto';
import { UpdateMentorProfileDto } from './dto/update-mentor-profile.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('mentor-profile')
export class MentorProfileController {
  constructor(private readonly mentorProfileService: MentorProfileService) { }

  @ApiOperation({
    summary: `${UserRole.MENTOR}, ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.MENTOR, UserRole.ASSISTANT)
  @Get('findMe')
  findMe(@Req() req: Request) {
    return this.mentorProfileService.findOne(+req['user'].id);
  }


  @ApiOperation({
    summary: `${UserRole.MENTOR}, ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.MENTOR, UserRole.ASSISTANT)
  @Post('createMe')
  create(
    @Body() payload: CreateMentorProfileDto,
    @Req() req: Request) {
    return this.mentorProfileService.create(payload, +req['user'].id);
  }


  @ApiOperation({
    summary: `${UserRole.MENTOR}, ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.MENTOR, UserRole.ASSISTANT)
  @Patch('updateMe')
  updateMe(
    @Req() req: Request,
    @Body() payload: UpdateMentorProfileDto) {
    return this.mentorProfileService.update(+req['user'].id, payload);
  }


  @ApiOperation({
    summary: `${UserRole.MENTOR}, ${UserRole.ASSISTANT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.MENTOR, UserRole.ASSISTANT)
  @Delete('removeMe')
  removeMe(@Req() req: Request) {
    return this.mentorProfileService.remove(+req['user'].id);
  }

  
  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.mentorProfileService.findAll();
  }



  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mentorProfileService.findOne(+id);
  }


  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMentorProfileDto: UpdateMentorProfileDto) {
    return this.mentorProfileService.update(+id, updateMentorProfileDto);
  }


  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mentorProfileService.remove(+id);
  }
}
