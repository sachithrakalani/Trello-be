import { List } from 'src/list/entities/list.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'task' })
export class Task {
  @PrimaryGeneratedColumn()
  taskId: number;

  @Column()
  taskName: string;

  @Column({ nullable: true })
  taskDescription: string;

  @CreateDateColumn()
  joinedAt: Date;

  @Column({ nullable: true })
  startDate: Date;

  @Column({ nullable: true })
  endDate: Date;

  @ManyToOne(() => List, (list) => list.listId, {
    onDelete: 'CASCADE',
  })
  list: List;
}
