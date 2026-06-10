<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# Trello Project

### Connect Postgres SQL Database

First install npm package,

- Install Postgres sql DB - npm install pg

- Install Typeorm - npm install @nestjs/typeorm typeorm

- Install nest js config - npm install @nestjs/config

![alt text](images/img1.png)

![alt text](images/img2.png)

Change the app.module.ts file. This is the configuration for PostgreSQL connection

```tsx

imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule],
      inject: [ConfigService],
      useFactory:(configService: ConfigService) =>({
        type:'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [],
        synchronize: true,
      })
    }),
  ],

```

![alt text](images/img3.png)

### Add Migration

- create data-source.ts file and change "synchronize: false" in app.module.ts file.

```tsx
data - source.ts;

import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { config } from 'dotenv';
config();

const configService = new ConfigService();

const password = configService.get<string>('DB_PASSWORD');
if (!password) {
  throw new Error('DB_PASSWORD is not set in .env file!');
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 5432),
  username: configService.get<string>('DB_USERNAME', 'postgres'),
  password,
  database: configService.get<string>('DB_NAME', 'trello-project-database'),

  entities: ['src/**/*.entity.ts'],
  migrations: ['src/migrations/**/*.ts'],

  logging: false,
  synchronize: false,
  migrationsRun: false,
});
```

![alt text](images/img4.png)

```tsx
app.module.ts

 synchronize: false,

```

![alt text](images/img5.png)

- create a script in package.json file

```tsx

"scripts": {
 "migration:generate": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli migration:generate -d src/data-source.ts",

 "migration:run": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli migration:run -d src/data-source.ts",

 "migration:revert": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli migration:revert -d src/data-source.ts",

 "migration:create": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli migration:create"

}

```

![alt text](images/img6.png)

### Create Entities

- Create User Entity

![alt text](images/img7.png)

![alt text](images/img8.png)

![alt text](images/img9.png)

- Create Workspace Entity

![alt text](images/img10.png)

![alt text](images/img11.png)

![alt text](images/img12.png)

![alt text](images/img13.png)

- Create Workspace User Entity

![alt text](images/img14.png)

![alt text](images/img15.png)

![alt text](images/img16.png)

![alt text](images/img17.png)

![alt text](images/img18.png)

- Create Boards Entity

![alt text](images/img19.png)

![alt text](images/img20.png)

![alt text](images/img21.png)

![alt text](images/img22.png)

![alt text](images/img23.png)

![alt text](images/img24.png)

- Create List Entity

![alt text](images/img45.png)

![alt text](images/img46.png)

![alt text](images/img47.png)

- Create Task Entity

![alt text](images/img56.png)

![alt text](images/img57.png)

![alt text](images/img58.png)

- add onDelete property in oneToMane relationship

![alt text](images/img64.png)

![alt text](images/img65.png)

![alt text](images/img66.png)

### Create User API's

1. User POST API - user sign-up api

- Add bcrypt hashed password package - npm install bcrypt

- Create a user signup request that automatically saves workspace data into the workspace table.

![alt text](images/img25.png)

![alt text](images/img26.png)

![alt text](images/img27.png)

![alt text](images/img28.png)

2. Auth POST API - user login api

- Add JDT Token - install these libraries -(npm install @nestjs/jwt @nestjs/passport passport passport-jwt
  npm install @types/passport-jwt -D)

![alt text](images/img29.png)

![alt text](images/img30.png)

### Create Boards API's

1. Boards POST API

![alt text](images/img31.png)

![alt text](images/img32.png)

![alt text](images/img33.png)

2. Get Boards by active workspaces id - GET API

![alt text](images/img41.png)

![alt text](images/img42.png)

![alt text](images/img43.png)

![alt text](images/img44.png)

3. Boards DELETE API

![alt text](images/img67.png)

### Create BoaWorkspace API's

1. Workspace POST API

![alt text](images/img34.png)

![alt text](images/img35.png)

![alt text](images/img36.png)

![alt text](images/img37.png)

![alt text](images/img38.png)

```tsx
workspace.controller.ts;

import { Controller, Post, Body } from '@nestjs/common';
import { WorkspaceService } from './workspace.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';

@Controller('workspace')
export class WorkspaceController {
  constructor(private readonly workspaceService: WorkspaceService) {}

  @Post()
  create(@Body() createWorkspaceDto: CreateWorkspaceDto) {
    return this.workspaceService.create(createWorkspaceDto);
  }
}
```

```tsx
workspace.module.ts;

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceUser } from 'src/workspace_users/entities/workspace_user.entity';

@Injectable()
export class WorkspaceService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Workspace)
    private readonly workspaceRepository: Repository<Workspace>,

    @InjectRepository(WorkspaceUser)
    private readonly workspaceUserRepository: Repository<WorkspaceUser>,
  ) {}

  async create(createWorkspaceDto: CreateWorkspaceDto) {
    const { workspaceName, userId } = createWorkspaceDto;

    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const workspace = await this.workspaceRepository.create({
      workspaceName,
      owner: user,
    });

    const savedWorkspace = await this.workspaceRepository.save(workspace);

    const workspaceUser = await this.workspaceUserRepository.create({
      trelloUser: user,
      workspace: savedWorkspace,
      role: 'Admin',
    });

    await this.workspaceUserRepository.save(workspaceUser);

    return {
      message: 'Workspace created successfully',
      workspace: savedWorkspace,
    };
  }
}
```

```tsx
create - workspace - dto.ts;

export class CreateWorkspaceDto {
  workspaceName: string;
  userId: number;
}
```

2.  Get workspaces by user id - GET API

```tsx
workspace.controller.ts

@Get('user/:userId')
getUserWorkspaces(@Param('userId') userId: string) {
  return this.workspaceService.getUserWorkspaces(+userId);
}

```

```tsx

workspace.service.ts

async getUserWorkspaces(userId: number) {
  const workspace = await this.workspaceRepository.find({
    where: {
      owner: {
        userId,
      },
    },
  });
  return workspace;
}

```

![alt text](images/img39.png)

![alt text](images/img40.png)

### Create List API's

1. User create board, automatically create default (To Do, Doing, Done) list

![alt text](images/img48.png)

![alt text](images/img49.png)

![alt text](images/img50.png)

2. Get list by board Id

![alt text](images/img51.png)

![alt text](images/img52.png)

3. Create List Post API (For Another Lists)

![alt text](images/img53.png)

![alt text](images/img54.png)

![alt text](images/img55.png)

### Create Task API's

1. Create Task Post API

![alt text](images/img59.png)

![alt text](images/img60.png)

![alt text](images/img61.png)

![alt text](images/img62.png)

2. Get Task by list Id

![alt text](images/img63.png)
