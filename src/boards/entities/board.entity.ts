import {} from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'boards' })
export class Boards {
  @PrimaryGeneratedColumn()
  boardID: number;

  @Column()
  boardName: string;

  @CreateDateColumn()
  joinedAt: Date;
}
