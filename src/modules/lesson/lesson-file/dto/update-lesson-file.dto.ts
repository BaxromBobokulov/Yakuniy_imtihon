import { PartialType } from '@nestjs/mapped-types';
import { CreateLessonFileDto } from './create-lesson-file.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateLessonFileDto extends PartialType(CreateLessonFileDto) {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    note: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    lessonId: number;
}
