import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsString } from "class-validator"

export class CreateRatingDto {

    @ApiProperty({ example: 4, description: 'Rating kurs uchun 1 dan 5 gacha bo\'ladi' })
    @IsNumber()
    rate: number

    @ApiProperty({ example: 'Great course!', description: 'Fikr-mulohaza matni' })
    @IsString()
    comment: string

    @ApiProperty({ example: 1, description: 'Foydalanuvchi IDsi' })
    @IsNumber()
    userId: number

    @ApiProperty({ example: 1, description: 'Kurs IDsi' })
    @IsNumber()
    courseId: number
}
