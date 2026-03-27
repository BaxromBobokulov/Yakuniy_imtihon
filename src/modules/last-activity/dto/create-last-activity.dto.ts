import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsString } from "class-validator"

export class CreateLastActivityDto {

    @ApiProperty({ example: 1, description: 'Foydalanuvchi ID' })
    @IsNumber() 
    userId: number

    @ApiProperty({ example: 1, description: 'Kurs ID' })
    @IsNumber()
    courseId: number

    @ApiProperty({ example: 1, description: 'Bo\'lim ID' })
    @IsNumber()
    sectionId: number

    @ApiProperty({ example: 1, description: 'Dars ID' })
    @IsNumber()
    lessonId: number

    @ApiProperty({ example: 'https://example.com', description: 'URL manzili' })
    @IsString()
    url: string
}
