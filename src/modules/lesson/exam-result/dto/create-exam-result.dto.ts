import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNumber } from "class-validator";

export class CreateExamResultDto {
    @ApiProperty({ example: 1 })
    @IsNumber()
    sectionLessonId: number;
}
