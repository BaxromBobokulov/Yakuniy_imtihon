import { PartialType } from '@nestjs/mapped-types';
import { CreateCourseCategoryDto } from './create-course-category.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { Optional } from '@nestjs/common';

export class UpdateCourseCategoryDto extends PartialType(CreateCourseCategoryDto) {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    name: string
}
