import { Test } from '@nestjs/testing';
import { TaskService } from './task.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { List } from 'src/list/entities/list.entity';
import { mockRepository } from 'src/common/test/mock.repository';
import { Task } from './entities/task.entity';

describe('TaskService', () => {
  let service: TaskService;

  let listRepo;
  let taskRepo;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TaskService,

        {
          provide: getRepositoryToken(List),
          useFactory: mockRepository,
        },

        {
          provide: getRepositoryToken(Task),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get(TaskService);

    listRepo = module.get(getRepositoryToken(List));

    taskRepo = module.get(getRepositoryToken(Task));
  });

  it('should create task', async () => {
    listRepo.findOne.mockResolvedValue({
      id: 1,
    });

    taskRepo.create.mockReturnValue({
      taskName: 'Task',
    });

    taskRepo.save.mockResolvedValue({
      taskId: 1,
    });

    const result = await service.create({
      taskName: 'Task',
      taskDescription: '',
      startDate: new Date(),
      endDate: new Date(),
      listId: 1,
    });

    expect(result.message).toEqual('Task created successfully');
  });
});
