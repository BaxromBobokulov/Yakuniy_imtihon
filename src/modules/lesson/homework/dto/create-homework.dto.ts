import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateHomeworkDto {
    @ApiProperty({ example: "Uyga vazifa" })
    @IsString()
    task: string;

    @ApiProperty({ example: 1 })
    @IsNumber()
    lessonId: number;
}
