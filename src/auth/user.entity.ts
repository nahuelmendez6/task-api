import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from 'src/tasks/task.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  // un usuario tiene muchas tareas
  // OneToMany se usa en el "dueño"
  // como un usuario es el propietario de las tareas
  // este será el "One"
  @OneToMany(() => Task, (task) => task.user, { eager: false })
  tasks: Task[];
}
