import { PartialType } from '@nestjs/mapped-types';
import { CreateMentorProfileDto } from './create-mentor-profile.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Optional } from '@nestjs/common';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateMentorProfileDto extends PartialType(CreateMentorProfileDto) {

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    about: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    job: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    experience: number

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    telegram: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    instagram: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    linkedin: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    facebook: string

    @ApiPropertyOptional()
    @Optional()
    @IsString()
    github: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    website: string
}
