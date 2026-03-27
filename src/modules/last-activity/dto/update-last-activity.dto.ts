import { PartialType } from '@nestjs/mapped-types';
import { CreateLastActivityDto } from './create-last-activity.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateLastActivityDto extends PartialType(CreateLastActivityDto) {
    @ApiPropertyOptional({ example: 1, description: 'Foydalanuvchi ID' })
    @IsOptional()
    @IsNumber()
    userId: number

    @ApiPropertyOptional({ example: 1, description: 'Kurs ID' })
    @IsOptional()
    @IsNumber()
    courseId: number

    @ApiPropertyOptional({ example: 1, description: 'Bo\'lim ID' })
    @IsOptional()
    @IsNumber()
    sectionId: number

    @ApiPropertyOptional({ example: 1, description: 'Dars ID' })
    @IsOptional()
    @IsNumber()
    lessonId: number

    @ApiPropertyOptional({ example: 'https://example.com', description: 'URL manzili' })
    @IsOptional()
    @IsString()
    url: string
}
