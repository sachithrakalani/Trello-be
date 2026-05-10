import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Workspace, WorkspaceUser])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
