import { PartialType } from '@nestjs/mapped-types';
import { CreateCourseDto } from './create-course.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { CourseLevel } from '@prisma/client';

export class UpdateCourseDto extends PartialType(CreateCourseDto) {
    
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    name: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    about: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    price: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    banner: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsEnum(CourseLevel)
    level: CourseLevel

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    categoryId: number

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    mentorId: number
}
