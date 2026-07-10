import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Workspace } from '../workspace/entities/workspace.entity';
import { WorkspaceUser } from '../workspace_users/entities/workspace_user.entity';
import { BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { mockRepository } from 'src/common/test/mock.repository';

/**
 * ✅ FIX: mock bcrypt properly (NO spyOn)
 */
jest.mock('bcrypt', () => ({
  hash: jest.fn(),
}));

describe('UsersService', () => {
  let service: UsersService;

  let userRepository: any;
  let workspaceRepository: any;
  let workspaceUserRepository: any;

  // const mockRepository = () => ({
  //   find: jest.fn(),
  //   findOne: jest.fn(),
  //   create: jest.fn(),
  //   save: jest.fn(),
  //   delete: jest.fn(),
  //   remove: jest.fn(),
  // });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useFactory: mockRepository,
        },
        {
          provide: getRepositoryToken(Workspace),
          useFactory: mockRepository,
        },
        {
          provide: getRepositoryToken(WorkspaceUser),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);

    userRepository = module.get(getRepositoryToken(User));
    workspaceRepository = module.get(getRepositoryToken(Workspace));
    workspaceUserRepository = module.get(
      getRepositoryToken(WorkspaceUser),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create()', () => {
    const createUserDto = {
      firstName: 'John',
      lastName: 'Doe',
      username: 'johndoe',
      email: 'john@gmail.com',
      password: '123456',
      workspaceName: 'John Workspace',
    };

    const savedUser = {
      userId: 1,
      firstName: 'John',
      lastName: 'Doe',
      username: 'johndoe',
      email: 'john@gmail.com',
      password: 'hashedPassword',
    };

    const savedWorkspace = {
      workspaceId: 1,
      workspaceName: 'John Workspace',
      owner: savedUser,
    };

    it('should create user successfully', async () => {
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');

      userRepository.create.mockReturnValue(savedUser);
      userRepository.save.mockResolvedValue(savedUser);

      workspaceRepository.create.mockReturnValue(savedWorkspace);
      workspaceRepository.save.mockResolvedValue(savedWorkspace);

      workspaceUserRepository.create.mockReturnValue({});
      workspaceUserRepository.save.mockResolvedValue({});

      const result = await service.create(createUserDto);

      expect(result).toEqual({
        message: 'User and workspace created successfully',
        user: savedUser,
        workspace: savedWorkspace,
      });

      expect(bcrypt.hash).toHaveBeenCalledWith('123456', 10);
    });

    it('should throw BadRequestException if email already exists', async () => {
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');

      userRepository.create.mockReturnValue(savedUser);

      userRepository.save.mockRejectedValue({
        code: '23505',
      });

      await expect(service.create(createUserDto)).rejects.toThrow(
        BadRequestException,
      );

      await expect(service.create(createUserDto)).rejects.toThrow(
        'Email already exists',
      );
    });

    it('should throw unknown error', async () => {
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');

      userRepository.create.mockReturnValue(savedUser);

      userRepository.save.mockRejectedValue(
        new Error('Database Error'),
      );

      await expect(service.create(createUserDto)).rejects.toThrow(
        'Database Error',
      );
    });
  });
});

