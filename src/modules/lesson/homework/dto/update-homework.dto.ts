import { PartialType } from '@nestjs/mapped-types';
import { CreateHomeworkDto } from './create-homework.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateHomeworkDto extends PartialType(CreateHomeworkDto) {
    @ApiPropertyOptional({ example: "Uyga vazifa" })
    @IsOptional()
    @IsString()
    task: string;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    lessonId: number;
}
