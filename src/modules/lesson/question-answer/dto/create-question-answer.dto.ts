import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateQuestionAnswerDto {
    @ApiProperty({ example: "Bu mavzuni kengroq tushuntirish uchun rasmiy hujjatlarni ko'rishingiz mumkin" })
    @IsString()
    text: string;

    @ApiProperty({ example: 1 })
    @IsNumber()
    questionId: number;
}
