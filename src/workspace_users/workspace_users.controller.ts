import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { WorkspaceUsersService } from './workspace_users.service';
import { CreateWorkspaceUserDto } from './dto/create-workspace_user.dto';
import { UpdateWorkspaceUserDto } from './dto/update-workspace_user.dto';

@Controller('workspace-users')
export class WorkspaceUsersController {
  constructor(private readonly workspaceUsersService: WorkspaceUsersService) {}

  @Post()
  create(@Body() createWorkspaceUserDto: CreateWorkspaceUserDto) {
    return this.workspaceUsersService.create(createWorkspaceUserDto);
  }

  @Get()
  findAll() {
    return this.workspaceUsersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workspaceUsersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWorkspaceUserDto: UpdateWorkspaceUserDto) {
    return this.workspaceUsersService.update(+id, updateWorkspaceUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workspaceUsersService.remove(+id);
  }
}
