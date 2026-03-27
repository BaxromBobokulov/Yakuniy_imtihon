import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsString } from "class-validator"

export class CreateMentorProfileDto {

    @ApiProperty()
    @IsString()
    about: string

    @ApiProperty()
    @IsString()
    job: string

    @ApiProperty()
    @IsNumber()
    experience: number

    @ApiProperty()
    @IsString()
    telegram: string

    @ApiProperty()
    @IsString()
    instagram: string

    @ApiProperty()
    @IsString()
    linkedin: string

    @ApiProperty()
    @IsString()
    facebook: string

    @ApiProperty()
    @IsString()
    github: string

    @ApiProperty()
    @IsString()
    website: string
}
