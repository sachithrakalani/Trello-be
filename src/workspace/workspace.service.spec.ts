import { Test, TestingModule } from '@nestjs/testing';
import { WorkspaceService } from './workspace.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceUser } from '../workspace_users/entities/workspace_user.entity';
import { NotFoundException } from '@nestjs/common';

describe('WorkspaceService', () => {
  let service: WorkspaceService;

  let userRepository: jest.Mocked<Repository<User>>;
  let workspaceRepository: jest.Mocked<Repository<Workspace>>;
  let workspaceUserRepository: jest.Mocked<Repository<WorkspaceUser>>;

  const mockRepository = () => ({
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
    remove: jest.fn(),
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkspaceService,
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

    service = module.get<WorkspaceService>(WorkspaceService);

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
    const createWorkspaceDto = {
      workspaceName: 'My Workspace',
      userId: 1,
    };

    const user = {
      userId: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@gmail.com',
    };

    const workspace = {
      workspaceId: 1,
      workspaceName: 'My Workspace',
      owner: user,
    };

    it('should create workspace successfully', async () => {
      userRepository.findOne.mockResolvedValue(user as any);

      workspaceRepository.create.mockReturnValue(workspace as any);
      workspaceRepository.save.mockResolvedValue(workspace as any);

      workspaceUserRepository.create.mockReturnValue({} as any);
      workspaceUserRepository.save.mockResolvedValue({} as any);

      const result = await service.create(createWorkspaceDto);

      expect(result).toEqual({
        message: 'Workspace created successfully',
        workspace,
      });

      expect(userRepository.findOne).toHaveBeenCalledWith({
        where: { userId: 1 },
      });

      expect(workspaceRepository.create).toHaveBeenCalledWith({
        workspaceName: 'My Workspace',
        owner: user,
      });

      expect(workspaceRepository.save).toHaveBeenCalled();

      expect(workspaceUserRepository.create).toHaveBeenCalledWith({
        trelloUser: user,
        workspace,
        role: 'Admin',
      });

      expect(workspaceUserRepository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException if user does not exist', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(
        service.create(createWorkspaceDto),
      ).rejects.toThrow(NotFoundException);

      await expect(
        service.create(createWorkspaceDto),
      ).rejects.toThrow('User not found');
    });
  });

  describe('getUserWorkspaces()', () => {
    it('should return all workspaces of a user', async () => {
      const workspaces = [
        {
          workspaceId: 1,
          workspaceName: 'Workspace 1',
        },
        {
          workspaceId: 2,
          workspaceName: 'Workspace 2',
        },
      ];

      workspaceRepository.find.mockResolvedValue(workspaces as any);

      const result = await service.getUserWorkspaces(1);

      expect(result).toEqual(workspaces);

      expect(workspaceRepository.find).toHaveBeenCalledWith({
        where: {
          owner: {
            userId: 1,
          },
        },
        relations: ['owner'],
      });
    });

    it('should return empty array if no workspaces found', async () => {
      workspaceRepository.find.mockResolvedValue([]);

      const result = await service.getUserWorkspaces(100);

      expect(result).toEqual([]);
    });
  });

  describe('findAll()', () => {
    it('should return default message', () => {
      expect(service.findAll()).toBe(
        'This action returns all workspace',
      );
    });
  });

  describe('findOne()', () => {
    it('should return default message', () => {
      expect(service.findOne(1)).toBe(
        'This action returns a #1 workspace',
      );
    });
  });

  describe('update()', () => {
    it('should return default message', () => {
      expect(service.update(1, {} as any)).toBe(
        'This action updates a #1 workspace',
      );
    });
  });

  describe('remove()', () => {
    it('should return default message', () => {
      expect(service.remove(1)).toBe(
        'This action removes a #1 workspace',
      );
    });
  });
});