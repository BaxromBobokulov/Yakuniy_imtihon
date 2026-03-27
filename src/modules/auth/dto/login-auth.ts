import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsString, IsStrongPassword } from "class-validator"

export class loginDto {

    @IsString()
    @ApiProperty()
    fullName: string

    @IsEmail()
    @ApiProperty()
    email : string

    @IsStrongPassword()
    @ApiProperty()
    password : string

}