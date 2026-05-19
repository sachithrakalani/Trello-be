import { Boards } from 'src/boards/entities/board.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'list' })
export class List {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listName: string;

  @ManyToOne(() => Boards, (board) => board.lists)
  board: Boards;
}
