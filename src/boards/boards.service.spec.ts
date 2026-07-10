import { Test } from '@nestjs/testing';
import { BoardsService } from './boards.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Boards } from './entities/board.entity';
import { Workspace } from '../workspace/entities/workspace.entity';
import { List } from '../list/entities/list.entity';
import { mockRepository } from '../common/test/mock.repository';

describe('BoardsService', () => {
  let service: BoardsService;

  let boardRepo: any;
  let workspaceRepo: any;
  let listRepo: any;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BoardsService,

        {
          provide: getRepositoryToken(Boards),
          useFactory: mockRepository,
        },

        {
          provide: getRepositoryToken(Workspace),
          useFactory: mockRepository,
        },

        {
          provide: getRepositoryToken(List),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get(BoardsService);

    boardRepo = module.get(getRepositoryToken(Boards));

    workspaceRepo = module.get(getRepositoryToken(Workspace));

    listRepo = module.get(getRepositoryToken(List));
  });

  it('should create board', async () => {
    const workspace = { workspaceId: 1 };

    workspaceRepo.findOne.mockResolvedValue(workspace);

    boardRepo.create.mockReturnValue({
      boardName: 'Board',
    });

    boardRepo.save.mockResolvedValue({
      boardId: 1,
      boardName: 'Board',
    });

    listRepo.create.mockImplementation((data) => data);

    listRepo.save.mockResolvedValue([]);

    const result = await service.create({
      boardName: 'Board',
      workspaceId: 1,
    });

    expect(result.message).toEqual(
      'Board created successfully',
    );
  });
});