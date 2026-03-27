import { PartialType } from '@nestjs/mapped-types';
import { CreateQuestionDto } from './create-question.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateQuestionDto extends PartialType(CreateQuestionDto) {
    @ApiPropertyOptional({ example: "Bu mavzu bo'yicha qo'shimcha resurslar bormi?" })
    @IsOptional()
    @IsString()
    text: string;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    courseId: number;

    @ApiPropertyOptional({ example: true })
    @IsOptional()
    @IsBoolean()
    read: boolean;
}
