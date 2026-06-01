import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { WorkspaceModule } from './workspace/workspace.module';
import { Workspace } from './workspace/entities/workspace.entity';
import { WorkspaceUsersModule } from './workspace_users/workspace_users.module';
import { WorkspaceUser } from './workspace_users/entities/workspace_user.entity';
import { BoardsModule } from './boards/boards.module';
import { Boards } from './boards/entities/board.entity';
import { AuthModule } from './auth/auth.module';
import { ListModule } from './list/list.module';
import { List } from './list/entities/list.entity';
import { TaskModule } from './task/task.module';
import { Task } from './task/entities/task.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule, AuthModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [User, Workspace, WorkspaceUser, Boards, List, Task],
        synchronize: false,
      }),
    }),
    UsersModule,
    WorkspaceModule,
    WorkspaceUsersModule,
    BoardsModule,
    ListModule,
    TaskModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
