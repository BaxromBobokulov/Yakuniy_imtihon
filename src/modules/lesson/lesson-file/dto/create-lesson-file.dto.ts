import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateLessonFileDto {

    @ApiProperty()
    @IsString()
    note: string;

    @ApiProperty()
    @IsNumber()
    lessonId: number;
}
