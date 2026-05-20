import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boards } from './entities/board.entity';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import { List } from 'src/list/entities/list.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Boards, Workspace, List])],
  controllers: [BoardsController],
  providers: [BoardsService],
})
export class BoardsModule {}
