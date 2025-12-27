import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'El título es obligatorio' })
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(10)
  description: string;
}
