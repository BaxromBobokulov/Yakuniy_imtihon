import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNumber } from "class-validator";

export class CreateLessonViewDto {
    @ApiProperty({ example: 1 })
    @IsNumber()
    lessonId: number;
}
