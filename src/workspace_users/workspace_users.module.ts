import { Module } from '@nestjs/common';
import { WorkspaceUsersService } from './workspace_users.service';
import { WorkspaceUsersController } from './workspace_users.controller';

@Module({
  controllers: [WorkspaceUsersController],
  providers: [WorkspaceUsersService],
})
export class WorkspaceUsersModule {}
