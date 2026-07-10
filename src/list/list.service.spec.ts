import { Test } from "@nestjs/testing";
import { ListService } from "./list.service";
import { List } from "./entities/list.entity";
import { Boards } from "src/boards/entities/board.entity";
import { getRepositoryToken } from "@nestjs/typeorm";
import { mockRepository } from "src/common/test/mock.repository";

describe('ListService', () => {
  let service: ListService;
  let boardRepo;
  let listRepo;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        ListService,

        {
          provide: getRepositoryToken(List),
          useFactory: mockRepository,
        },

        {
          provide: getRepositoryToken(Boards),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get(ListService);

    listRepo = module.get(getRepositoryToken(List));

    boardRepo = module.get(getRepositoryToken(Boards));
  });

  it('should create list', async () => {
    boardRepo.findOne.mockResolvedValue({
      boardId: 1,
    });

    listRepo.create.mockReturnValue({
      listName: 'Todo',
    });

    listRepo.save.mockResolvedValue({
      listName: 'Todo',
    });

    const result = await service.create({
      listName: 'Todo',
      boardId: 1,
    });

    expect(result.message).toEqual(
      'Create List Successfully',
    );
  });
});