import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Boards } from './entities/board.entity';
import { Repository } from 'typeorm';
import { Workspace } from 'src/workspace/entities/workspace.entity';

@Injectable()
export class BoardsService {
  constructor(
    @InjectRepository(Boards)
    private boardRepository: Repository<Boards>,

    @InjectRepository(Workspace)
    private workspaceRepository: Repository<Workspace>,
  ) {}

  async create(createBoardDto: CreateBoardDto) {
    const { boardName, workspaceId } = createBoardDto;

    const workspace = await this.workspaceRepository.findOne({
      where: { workspaceId },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const board = this.boardRepository.create({
      boardName,
      workspace,
    });

    await this.boardRepository.save(board);

    return {
      message: 'Board created successfully',
      board: board,
    };
  }

  async getBoardsWorkspace(workspaceId: number) {
    const board = await this.boardRepository.find({
      where: {
        workspace: {
          workspaceId,
        },
      },
    });
    return board;
  }
}
