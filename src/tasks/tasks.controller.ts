import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { TaskService } from './tasks.service';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

import { AuthGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/auth/user.entity';
/**
 * el decorador Controller define el prefijo de la ruta
 * todas las funciones aca dentro cargan desde  http://localhost:3000/tasks
 */

@Controller('tasks') // http://localhost:3000/tasks
@UseGuards(AuthGuard)
export class TaskController {
  // inyectamos el servicio mediante el constructor

  /**
   *Inyección de dependencias:
   al poner private en el constructor, NestJS crea una
   instancia de TaskService automaticamente y la hace
   accesubke en toda la clase como this.taskService
   *
   */
  constructor(private tasksService: TaskService) {}

  @Get()
  async getAllTasks(): Promise<Task[]> {
    return await this.tasksService.findAll();
  }

  @Get(':id')
  async getTaksById(@Param('id') id: string): Promise<Task> {
    return await this.tasksService.findById(id);
  }

  @Patch(':id')
  async updateTask(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return await this.tasksService.updateTask(id, updateTaskDto);
  }

  @Post()
  async createTask(
    @Body() createTaskDto: CreateTaskDto,
    @GetUser() user: User,
  ): Promise<Task> {
    return await this.tasksService.createTask(createTaskDto, user);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string): Promise<void> {
    return await this.tasksService.deleteTask(id);
  }
}
