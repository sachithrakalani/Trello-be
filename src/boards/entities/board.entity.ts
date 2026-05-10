import {} from 'src/users/entities/user.entity';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

@Entity({ name: 'boards' })
export class Boards {
  @PrimaryGeneratedColumn()
  boardId: number;

  @Column()
  boardName: string;

  @CreateDateColumn()
  joinedAt: Date;

  @ManyToOne(() => Workspace, (workspace) => workspace.boards)
  @JoinColumn({ name: 'workspaceId' })
  workspace: Workspace;
}
