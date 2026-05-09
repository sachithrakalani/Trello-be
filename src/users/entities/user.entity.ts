import { Workspace } from 'src/workspace/entities/workspace.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  uasename: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  workspaceNmae: string;

  @OneToMany(() => Workspace, (workspace) => workspace.owner)
  workspaceOwnerId: Workspace;
}
