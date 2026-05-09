import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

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
}
