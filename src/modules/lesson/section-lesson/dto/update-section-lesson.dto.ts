import { PartialType } from '@nestjs/mapped-types';
import { CreateSectionLessonDto } from './create-section-lesson.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateSectionLessonDto extends PartialType(CreateSectionLessonDto) {
    
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    name: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    courseId: number
}
