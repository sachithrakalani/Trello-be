import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { List } from './entities/list.entity';
import { Repository } from 'typeorm';
import { Boards } from 'src/boards/entities/board.entity';

@Injectable()
export class ListService {
  constructor(
    @InjectRepository(List)
    private readonly listRepository: Repository<List>,

    @InjectRepository(Boards)
    private readonly boardRepository: Repository<Boards>,
  ) {}

  async create(createListDto: CreateListDto) {
    const { listName, boardId } = createListDto;

    const board = await this.boardRepository.findOne({
      where: { boardId },
    });

    if (!board) {
      throw new NotFoundException('User not found');
    }

    const list = await this.listRepository.create({
      listName,
      board: board,
    });

    await this.listRepository.save(list);

    return {
      message: 'Create List Successfully',
      list,
    };
  }

  findAll() {
    return `This action returns all list`;
  }

  findOne(id: number) {
    return `This action returns a #${id} list`;
  }

  update(id: number, updateListDto: UpdateListDto) {
    return `This action updates a #${id} list`;
  }

  remove(id: number) {
    return `This action removes a #${id} list`;
  }
}
