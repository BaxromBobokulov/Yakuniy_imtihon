import { PartialType } from '@nestjs/mapped-types';
import { CreateRatingDto } from './create-rating.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateRatingDto extends PartialType(CreateRatingDto) {
    @ApiPropertyOptional({ example: 4, description: 'Rating kurs uchun 1 dan 5 gacha bo\'ladi' })
    @IsOptional()
    @IsNumber()
    rate: number

    @ApiPropertyOptional({ example: 'Great course!', description: 'Fikr-mulohaza matni' })
    @IsOptional()
    @IsString()
    comment: string

    @ApiPropertyOptional({ example: 1, description: 'Foydalanuvchi IDsi' })
    @IsOptional()
    @IsNumber()
    userId: number

    @ApiPropertyOptional({ example: 1, description: 'Kurs IDsi' })
    @IsOptional()
    @IsNumber()
    courseId: number
}
