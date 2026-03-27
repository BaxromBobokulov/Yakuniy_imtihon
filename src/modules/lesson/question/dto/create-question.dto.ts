import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateQuestionDto {
    @ApiProperty({ example: "Bu mavzu bo'yicha qo'shimcha resurslar bormi?" })
    @IsString()
    text: string;

    @ApiProperty({ example: 1 })
    @IsNumber()
    courseId: number;
}
