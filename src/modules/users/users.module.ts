import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/core/database/database.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
