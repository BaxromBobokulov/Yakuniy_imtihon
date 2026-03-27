import { PartialType } from '@nestjs/mapped-types';
import { CreateQuestionAnswerDto } from './create-question-answer.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateQuestionAnswerDto extends PartialType(CreateQuestionAnswerDto) {
    @ApiPropertyOptional({ example: "Bu mavzuni kengroq tushuntirish uchun rasmiy hujjatlarni ko'rishingiz mumkin" })
    @IsOptional()
    @IsString()
    text: string;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    questionId: number;
}
