import { PartialType } from '@nestjs/mapped-types';
import { CreateLessonViewDto } from './create-lesson-view.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class UpdateLessonViewDto extends PartialType(CreateLessonViewDto) {
    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    lessonId: number;

    @ApiPropertyOptional({ example: true })
    @IsOptional()
    @IsBoolean()
    view: boolean;
}
