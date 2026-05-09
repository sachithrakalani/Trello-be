import { Injectable } from '@nestjs/common';
import { CreateWorkspaceUserDto } from './dto/create-workspace_user.dto';
import { UpdateWorkspaceUserDto } from './dto/update-workspace_user.dto';

@Injectable()
export class WorkspaceUsersService {
  create(createWorkspaceUserDto: CreateWorkspaceUserDto) {
    return 'This action adds a new workspaceUser';
  }

  findAll() {
    return `This action returns all workspaceUsers`;
  }

  findOne(id: number) {
    return `This action returns a #${id} workspaceUser`;
  }

  update(id: number, updateWorkspaceUserDto: UpdateWorkspaceUserDto) {
    return `This action updates a #${id} workspaceUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} workspaceUser`;
  }
}
