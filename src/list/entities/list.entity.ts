import { Boards } from 'src/boards/entities/board.entity';
import { Task } from 'src/task/entities/task.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'list' })
export class List {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listName: string;

  @ManyToOne(() => Boards, (board) => board.lists, {
    onDelete: 'CASCADE',
  })
  board: Boards;

  @OneToMany(() => Task, (task) => task.list)
  listId: List[];
}
