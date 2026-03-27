import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsString } from "class-validator"

export class CreateSectionLessonDto {

    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsNumber()
    courseId: number
}
