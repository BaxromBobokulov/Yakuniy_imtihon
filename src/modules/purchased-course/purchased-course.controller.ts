import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UseInterceptors } from '@nestjs/common';
import { PurchasedCourseService } from './purchased-course.service';
import { CreatePurchasedCourseDto } from './dto/create-purchased-course.dto';
import { UpdatePurchasedCourseDto } from './dto/update-purchased-course.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { PaidVia, UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.decorators';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiBearerAuth()
@Controller('purchased-course')
export class PurchasedCourseController {
  constructor(private readonly purchasedCourseService: PurchasedCourseService) { }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR}, ${UserRole.STUDENT} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.STUDENT)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        courseId: { type: "string", example: "Bu kurs haqida" },
        amount: { type: "number", example: 100000 },
        paidVia: {
          type: "string",
          enum: Object.values(PaidVia),
          default: PaidVia.CLICK,
          description: "To'lov turini tanlang"
        },
      }
    }
  })
  @UseInterceptors(FileInterceptor('file'))
  @Post()
  create(@Body() payload: CreatePurchasedCourseDto,
  @Req() req: Request) {
    return this.purchasedCourseService.create(payload, +req['user'].id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN}, ${UserRole.MENTOR}, ${UserRole.STUDENT} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MENTOR, UserRole.STUDENT)
  @Get('showMyPurchased')
  showMyPurchased(
    @Req() req: Request
  ) {
    return this.purchasedCourseService.showMyPurchased(req['user'].id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('all')
  findAll() {
    return this.purchasedCourseService.findAll();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('arxiv')
  findAllArxiv() {
    return this.purchasedCourseService.findAllArchived();
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchasedCourseService.findOne(+id);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePurchasedCourseDto: UpdatePurchasedCourseDto) {
    return this.purchasedCourseService.update(+id, updatePurchasedCourseDto);
  }

  @ApiOperation({
    summary: `${UserRole.ADMIN} `
  })
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.purchasedCourseService.remove(+id);
  }
}
