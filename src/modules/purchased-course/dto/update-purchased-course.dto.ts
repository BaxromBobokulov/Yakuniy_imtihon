import { PartialType } from '@nestjs/mapped-types';
import { CreatePurchasedCourseDto } from './create-purchased-course.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { PaidVia } from '@prisma/client';

export class UpdatePurchasedCourseDto extends PartialType(CreatePurchasedCourseDto) {
    
        @ApiPropertyOptional()
        @IsOptional()
        @IsNumber()
        userId: number
    
        @ApiPropertyOptional()
        @IsOptional()
        @IsNumber()
        courseId: number
    
        @ApiPropertyOptional()
        @IsOptional()
        @IsNumber()
        amount: number
    
        @ApiPropertyOptional()
        @IsOptional()
        @IsEnum(PaidVia)
        paidVia: PaidVia
        
}
