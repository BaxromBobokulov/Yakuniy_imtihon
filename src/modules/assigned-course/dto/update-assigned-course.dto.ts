import { PartialType } from '@nestjs/mapped-types';
import { CreateAssignedCourseDto } from './create-assigned-course.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateAssignedCourseDto extends PartialType(CreateAssignedCourseDto) {

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    userId: number

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    courseId: number
}
