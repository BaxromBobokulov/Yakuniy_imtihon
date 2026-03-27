import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentExamQuestionDto } from './create-student-exam-question.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ExamAnswer } from '@prisma/client';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';

export class UpdateStudentExamQuestionDto extends PartialType(CreateStudentExamQuestionDto) {
    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    examId: number;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    sectionLessonId: number;

    @ApiPropertyOptional({ enum: ExamAnswer, example: ExamAnswer.variantA })
    @IsOptional()
    @IsEnum(ExamAnswer)
    answer: ExamAnswer;
}
