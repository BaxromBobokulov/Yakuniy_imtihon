import { ApiProperty } from "@nestjs/swagger"
import { CourseLevel } from "@prisma/client"
import { IsEnum, IsNumber, IsString } from "class-validator"

export class CreateCourseDto {

    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsString()
    about: string

    @ApiProperty()
    @IsString()
    price: string

    @ApiProperty()
    @IsString()
    banner: string

    @ApiProperty()
    @IsEnum(CourseLevel)
    level: CourseLevel

    @ApiProperty()
    @IsNumber()
    categoryId: number

    @ApiProperty()
    @IsNumber()
    mentorId: number
}
