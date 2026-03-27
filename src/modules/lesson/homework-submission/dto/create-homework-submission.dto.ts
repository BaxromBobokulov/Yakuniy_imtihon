import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateHomeworkSubmissionDto {
    @ApiProperty({ example: "Vazifani bajarib yubordim" })
    @IsString()
    text: string;

    @ApiProperty({ example: 1 })
    @IsNumber()
    homeworkId: number;
}
