import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';

@Injectable()
export class WorkspaceService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Workspace)
    private readonly workspaceRepository: Repository<Workspace>,

    @InjectRepository(WorkspaceUser)
    private readonly workspaceUserRepository: Repository<WorkspaceUser>,
  ) {}

  async create(createWorkspaceDto: CreateWorkspaceDto) {
    const { workspaceName, userId } = createWorkspaceDto;

    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const workspace = await this.workspaceRepository.create({
      workspaceName,
      owner: user,
    });

    const savedWorkspace = await this.workspaceRepository.save(workspace);

    const workspaceUser = await this.workspaceUserRepository.create({
      trelloUser: user,
      workspace: savedWorkspace,
      role: 'Admin',
    });

    await this.workspaceUserRepository.save(workspaceUser);

    return {
      message: 'Workspace created successfully',
      workspace: savedWorkspace,
    };
  }

  async getUserWorkspaces(userId: number) {
    const workspace = await this.workspaceRepository.find({
      where: {
        owner: {
          userId,
        },
      },
      relations: ['owner'],
    });
    return workspace;
  }

  findAll() {
    return `This action returns all workspace`;
  }

  findOne(id: number) {
    return `This action returns a #${id} workspace`;
  }

  update(id: number, updateWorkspaceDto: UpdateWorkspaceDto) {
    return `This action updates a #${id} workspace`;
  }

  remove(id: number) {
    return `This action removes a #${id} workspace`;
  }
}
