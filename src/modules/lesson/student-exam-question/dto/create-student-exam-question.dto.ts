import { ApiProperty } from "@nestjs/swagger";
import { ExamAnswer } from "@prisma/client";
import { IsEnum, IsNumber } from "class-validator";

export class CreateStudentExamQuestionDto {
    @ApiProperty({ example: 1 })
    @IsNumber()
    examId: number;

    @ApiProperty({ example: 1 })
    @IsNumber()
    sectionLessonId: number;

    @ApiProperty({ enum: ExamAnswer, example: ExamAnswer.variantA })
    @IsEnum(ExamAnswer)
    answer: ExamAnswer;
}
