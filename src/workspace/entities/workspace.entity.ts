import { Boards } from 'src/boards/entities/board.entity';
import { User } from 'src/users/entities/user.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
@Entity({ name: 'workspace' })
export class Workspace {
  @PrimaryGeneratedColumn()
  workspaceId: number;

  @Column()
  workspaceName: string;

  @CreateDateColumn()
  joinedAt: Date;

  @ManyToOne(() => User, (user) => user.workspaces)
  owner: User;

  @OneToMany(() => WorkspaceUser, (workspaceUser) => workspaceUser.workspace)
  workspaceUsers: WorkspaceUser[];

  @OneToMany(() => Boards, (boards) => boards.workspaceId)
  workspace: Boards[];
}
