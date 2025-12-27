import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
// import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../auth/user.entity';

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

@Entity() // este decorador le dice a TypeORM que es una tabla
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({
    type: 'simple-enum',
    enum: TaskStatus,
    default: TaskStatus.PENDING,
  })
  status: TaskStatus;

  // el Many se pone en el objeto que es poseido
  // como aca muchas tareas pertenecen a un usuario
  // se pone el Many
  @ManyToOne(() => User, (user) => user.tasks, { eager: false })
  user: User;
}
