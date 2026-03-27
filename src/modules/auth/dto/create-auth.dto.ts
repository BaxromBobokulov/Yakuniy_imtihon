import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsPhoneNumber, IsString, IsStrongPassword } from "class-validator"

export class CreateAuthDto {

    @IsString()
    @ApiProperty()
    fullName: string

    @IsStrongPassword()
    @ApiProperty()
    password: string

    @IsEmail()
    @ApiProperty()
    email : string

    @IsPhoneNumber("UZ")
    @ApiProperty()
    phone: string
}
