import { PartialType } from '@nestjs/mapped-types';
import { CreateExamResultDto } from './create-exam-result.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateExamResultDto extends PartialType(CreateExamResultDto) {
    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    sectionLessonId: number;
}
