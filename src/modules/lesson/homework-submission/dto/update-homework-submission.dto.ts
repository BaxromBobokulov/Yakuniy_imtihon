import { PartialType } from '@nestjs/mapped-types';
import { CreateHomeworkSubmissionDto } from './create-homework-submission.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateHomeworkSubmissionDto extends PartialType(CreateHomeworkSubmissionDto) {
    @ApiPropertyOptional({ example: "Vazifani bajarib yubordim" })
    @IsOptional()
    @IsString()
    text: string;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsNumber()
    homeworkId: number;

    @ApiPropertyOptional({ example: "Yaxshi bajarilmagan" })
    @IsOptional()
    @IsString()
    reason: string;
}
