import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { LastActivityService } from './last-activity.service';
import { CreateLastActivityDto } from './dto/create-last-activity.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';

@ApiBearerAuth()
@Controller('last-activity')
export class LastActivityController {
  constructor(private readonly lastActivityService: LastActivityService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT} , ${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT, UserRole.STUDENT)
  @Post()
  create(@Body() createLastActivityDto: CreateLastActivityDto) {
    return this.lastActivityService.create(createLastActivityDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.lastActivityService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} , ${UserRole.MENTOR} , ${UserRole.ASSISTANT} , ${UserRole.STUDENT}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.ASSISTANT, UserRole.STUDENT)
  @Get('my-activity')
  findMyActivity(@Req() req: any) {
    return this.lastActivityService.findMyActivity(req.user.id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lastActivityService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}`
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lastActivityService.remove(+id);
  }
}
