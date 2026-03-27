import { ApiProperty } from "@nestjs/swagger"
import { PaidVia } from "@prisma/client"
import { IsEnum, IsNumber } from "class-validator"

export class CreatePurchasedCourseDto {

    @ApiProperty()
    @IsNumber()
    userId: number

    @ApiProperty()
    @IsNumber()
    courseId: number

    @ApiProperty()
    @IsNumber()
    amount: number

    @ApiProperty()
    @IsEnum(PaidVia)
    paidVia: PaidVia
}
