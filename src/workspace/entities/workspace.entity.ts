import { User } from 'src/users/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
@Entity({ name: 'workspace' })
export class Workspace {
  @PrimaryGeneratedColumn()
  workspaceId: number;

  @Column()
  workspaceName: string;

  @ManyToOne(() => User, (user) => user.workspaces)
  owner: User;
}
