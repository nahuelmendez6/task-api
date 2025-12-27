import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { Task, TaskStatus } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../auth/user.entity';

@Injectable() // este decorador permite que Nest inyecte este servicio en otras clases
export class TaskService {
  constructor(
    @InjectRepository(Task)
    // inyección de repositorio
    private readonly taskRepository: Repository<Task>,
  ) {}

  // Task[] es el tipo de datos que devuelve la funcion
  async findAll(): Promise<Task[]> {
    return await this.taskRepository.find();
  }

  async findById(id: string): Promise<Task> {
    const found = await this.taskRepository.findOne({ where: { id: id } });

    if (!found) {
      throw new NotFoundException();
    }

    return found;
  }

  async createTask(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
    const task = this.taskRepository.create({
      ...createTaskDto,
      user: user,
      status: TaskStatus.PENDING,
    });

    return await this.taskRepository.save(task);
  }

  async updateTask(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    // 1. Reutilizamos el metodo para buscar por id
    const task = await this.findById(id);

    // 2. Combinamos los datos nuevos sobre la task encontrada
    Object.assign(task, updateTaskDto);

    return await this.taskRepository.save(task);
  }

  async deleteTask(id: string): Promise<void> {
    const result = this.taskRepository.delete(id);
    // result.affected indica cuantas filas se borraron
    // si es 0, significa que el id no existe
    if ((await result).affected === 0) {
      throw new NotFoundException();
    }
  }
}
