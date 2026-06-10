import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Boards } from './entities/board.entity';
import { Repository } from 'typeorm';
import { Workspace } from 'src/workspace/entities/workspace.entity';
import { List } from 'src/list/entities/list.entity';

@Injectable()
export class BoardsService {
  constructor(
    @InjectRepository(Boards)
    private boardRepository: Repository<Boards>,

    @InjectRepository(Workspace)
    private workspaceRepository: Repository<Workspace>,

    @InjectRepository(List)
    private listRepository: Repository<List>,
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

    const savedBoard = await this.boardRepository.save(board);

    const defaultList = ['To Do', 'Doing', 'Done'];

    const list = defaultList.map((listName) =>
      this.listRepository.create({
        listName,
        board: savedBoard,
      }),
    );

    await this.listRepository.save(list);

    return {
      message: 'Board created successfully',
      board: savedBoard,
      list,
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

  async findOne(id: number) {
    const board = await this.boardRepository.findOne({
      where: {
        boardId: id,
      },
      relations: ['lists'],
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    return board;
  }

  async remove(id: number) {
    const board = await this.boardRepository.findOne({
      where: { boardId: id },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    await this.boardRepository.remove(board);

    return { message: 'Board deleted successfully' };
  }
}
