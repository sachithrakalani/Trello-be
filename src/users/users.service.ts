import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Workspace)
    private workspaceRepository: Repository<Workspace>,

    @InjectRepository(WorkspaceUser)
    private workspaceUserRepository: Repository<WorkspaceUser>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { firstName, lastName, username, email, password, workspaceName } =
      createUserDto;

    const hashedPassword = await bcrypt.hash(password, 10);

    const trelloUser = this.userRepository.create({
      firstName,
      lastName,
      username,
      email,
      password: hashedPassword,
      workspaceName,
    });

    try {
      const savedUser = await this.userRepository.save(trelloUser);

      const workspace = this.workspaceRepository.create({
        workspaceName: workspaceName,
        owner: savedUser,
      });
      const savedWorkspace = await this.workspaceRepository.save(workspace);

      const role =
        savedUser.userId === savedWorkspace.owner.userId ? 'Admin' : 'Member';

      const workspaceUser = this.workspaceUserRepository.create({
        trelloUser: savedUser,
        workspace: savedWorkspace,
        role,
      });

      await this.workspaceUserRepository.save(workspaceUser);
      return {
        message: 'User and workspace created successfully',
        user: savedUser,
        workspace: savedWorkspace,
      };
    } catch (error) {
      if (error.code === '23505') {
        throw new BadRequestException('Email already exists');
      }

      throw error;
    }
  }
}
