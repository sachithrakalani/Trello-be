import { User } from 'src/users/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'workspace' })
export class Workspace {
  @PrimaryGeneratedColumn()
  workspaceId: string;

  @Column()
  workspaceName: string;

  @ManyToOne(() => User, (user) => user.workspaceOwnerId)
  owner: User;
}
