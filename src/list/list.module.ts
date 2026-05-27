import { Module } from '@nestjs/common';
import { ListService } from './list.service';
import { ListController } from './list.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boards } from 'src/boards/entities/board.entity';
import { List } from './entities/list.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Boards, List])],
  controllers: [ListController],
  providers: [ListService],
})
export class ListModule {}
