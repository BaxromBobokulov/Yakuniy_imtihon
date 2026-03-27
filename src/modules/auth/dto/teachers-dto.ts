import { ApiProperty } from "@nestjs/swagger"
import { UserRole } from "@prisma/client"
import { IsEmail, IsEnum, IsPhoneNumber, IsString, IsStrongPassword } from "class-validator"

export class TeacherAuthDto {

    @IsString()
    @ApiProperty()
    fullName: string

    @IsStrongPassword()
    @ApiProperty()
    password: string

    @IsEmail()
    @ApiProperty()
    email: string

    @IsPhoneNumber("UZ")
    @ApiProperty()
    phone: string


    @ApiProperty({
        enum: UserRole,
        default: UserRole.ASSISTANT
    })
    @IsEnum(UserRole)
    role?: UserRole;
}
