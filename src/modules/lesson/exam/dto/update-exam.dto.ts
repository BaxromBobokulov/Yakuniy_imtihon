import { PartialType } from '@nestjs/mapped-types';
import { CreateExamDto } from './create-exam.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ExamAnswer } from '@prisma/client';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateExamDto extends PartialType(CreateExamDto) {
    @ApiPropertyOptional({ example: "JavaScript nima?" })
    @IsOptional()
    @IsString()
    question: string;

    @ApiPropertyOptional({ example: "Dasturlash tili" })
    @IsOptional()
    @IsString()
    variantA: string;

    @ApiPropertyOptional({ example: "Markup tili" })
    @IsOptional()
    @IsString()
    variantB: string;

    @ApiPropertyOptional({ example: "Ma'lumotlar bazasi" })
    @IsOptional()
    @IsString()
    variantC: string;

    @ApiPropertyOptional({ example: "Operatsion tizim" })
    @IsOptional()
    @IsString()
    variantD: string;

    @ApiPropertyOptional({ enum: ExamAnswer, example: ExamAnswer.variantA })
    @IsOptional()
    @IsEnum(ExamAnswer)
    answer: ExamAnswer;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    sectionLessonId: number;
}
