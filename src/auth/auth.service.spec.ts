import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { mockRepository } from '../common/test/mock.repository';
import { UnauthorizedException } from '@nestjs/common';
import { User } from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';

/**
 * IMPORTANT:
 * Mock bcrypt properly to avoid "Cannot redefine property: compare"
 */
jest.mock('bcrypt', () => ({
  compare: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;
  let repository: any;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,

        {
          provide: getRepositoryToken(User),
          useFactory: mockRepository,
        },

        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    repository = module.get(getRepositoryToken(User));
    jwtService = module.get(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should login successfully', async () => {
    const user = {
      userId: 1,
      firstName: 'John',
      email: 'john@gmail.com',
      password: 'hashed',
    };

    repository.findOne.mockResolvedValue(user);

    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    const result = await service.login(
      'john@gmail.com',
      'password',
    );

    expect(result).toEqual({
      access_token: 'token',
      user,
    });

    expect(jwtService.sign).toHaveBeenCalledWith({
      userId: user.userId,
      email: user.email,
      firstName: user.firstName,
    });
  });

  it('should throw Unauthorized when user not found', async () => {
    repository.findOne.mockResolvedValue(null);

    await expect(
      service.login('wrong@email.com', '1234'),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should throw Unauthorized when password is incorrect', async () => {
    const user = {
      userId: 1,
      email: 'john@gmail.com',
      password: 'hashed',
    };

    repository.findOne.mockResolvedValue(user);

    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    await expect(
      service.login('john@gmail.com', 'wrong-password'),
    ).rejects.toThrow(UnauthorizedException);
  });
});