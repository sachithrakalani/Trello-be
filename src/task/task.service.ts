import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { List } from 'src/list/entities/list.entity';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(List)
    private listRepository: Repository<List>,

    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto) {
    const { taskName, taskDescription, startDate, endDate, listId } =
      createTaskDto;

    const list = await this.listRepository.findOne({
      where: { id: listId },
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    const task = this.taskRepository.create({
      taskName,
      taskDescription,
      startDate,
      endDate,
      list,
    });

    await this.taskRepository.save(task);

    return {
      message: 'Task created successfully',
      task,
    };
  }

  async getTaskByListId(id: number) {
    const task = await this.taskRepository.find({
      where: {
        list: {
          id,
        },
      },
    });
    return task;
  }

  async moveTask(taskId: number, id: number) {
    const task = await this.taskRepository.findOne({
      where: { taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    const list = await this.listRepository.findOne({
      where: { id },
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    task.list = list;

    return this.taskRepository.save(task);
  }

  findAll() {
    return `This action returns all task`;
  }

  findOne(id: number) {
    return `This action returns a #${id} task`;
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return `This action updates a #${id} task`;
  }

  // remove(id: number) {
  //   return `This action removes a #${id} task`;
  // }

  async remove(id: number) {
    const result = await this.taskRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Task not found');
    }

    return {
      message: 'Task deleted successfully',
    };
  }
}
