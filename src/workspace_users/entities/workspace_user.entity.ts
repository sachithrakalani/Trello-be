import { User } from 'src/users/entities/user.entity';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'workspace_users' })
export class WorkspaceUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  role: string;

  @CreateDateColumn()
  joinedAt: Date;

  @ManyToOne(() => User, (user) => user.workspaceUsers)
  trelloUser: User;

  @ManyToOne(() => Workspace, (workspace) => workspace.workspaceUsers)
  workspace: Workspace;
}
