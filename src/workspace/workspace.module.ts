import { Module } from '@nestjs/common';
import { WorkspaceService } from './workspace.service';
import { WorkspaceController } from './workspace.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Workspace, WorkspaceUser])],
  controllers: [WorkspaceController],
  providers: [WorkspaceService],
})
export class WorkspaceModule {}
