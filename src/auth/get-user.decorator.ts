// permite crear decoradores personalizados para parametros
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
// entidad User
import { User } from './user.entity';

export const GetUser = createParamDecorator(
  // _data: parametro opcional que permitiria pasar info al decorador
  // ctx: contexto de ejecucion (request, response, ....)
  (_data, ctx: ExecutionContext): User => {
    // cambia el contexto generico al contexto HTTP
    const req = ctx.switchToHttp().getRequest();
    // devuelve el usuario que fue inyectado por Passport
    return req.user;
  },
);
