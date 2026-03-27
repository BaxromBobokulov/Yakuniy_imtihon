import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsOptional, IsPhoneNumber, IsString, IsStrongPassword } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
        @IsString()
        @IsOptional()
        @ApiPropertyOptional()
        fullName: string
    
        @IsStrongPassword()
        @IsOptional()
        @ApiPropertyOptional()
        password: string
    
        @IsEmail()
        @ApiPropertyOptional()
        @IsOptional()
        email : string
    
        @IsPhoneNumber("UZ")
        @ApiPropertyOptional()
        @IsOptional()
        phone: string
}
