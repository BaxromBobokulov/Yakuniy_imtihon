import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class PublishedDto {

    @ApiProperty()
    @IsBoolean()
    published : Boolean
}