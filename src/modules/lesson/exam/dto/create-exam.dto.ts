import { ApiProperty } from "@nestjs/swagger";
import { ExamAnswer } from "@prisma/client";
import { IsEnum, IsNumber, IsString } from "class-validator";

export class CreateExamDto {
    @ApiProperty({ example: "JavaScript nima?" })
    @IsString()
    question: string;

    @ApiProperty({ example: "Dasturlash tili" })
    @IsString()
    variantA: string;

    @ApiProperty({ example: "Markup tili" })
    @IsString()
    variantB: string;

    @ApiProperty({ example: "Ma'lumotlar bazasi" })
    @IsString()
    variantC: string;

    @ApiProperty({ example: "Operatsion tizim" })
    @IsString()
    variantD: string;

    @ApiProperty({ enum: ExamAnswer, example: ExamAnswer.variantA })
    @IsEnum(ExamAnswer)
    answer: ExamAnswer;

    @ApiProperty({ example: 1 })
    @IsNumber()
    sectionLessonId: number;
}
