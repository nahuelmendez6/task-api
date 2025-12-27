// este archivo define una estrategia de autenticacion JWT

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  // el constructor se ejecuta cuando NestJs crea la estrategia
  constructor(
    // inyecta repositorio de usuarios
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {
    // llama al constructor de PassportStrategy
    super({
      // define de donde se extrae el JWT
      // extrae el token del Header "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // clave secreta para validar la firma del token
      secretOrKey: 'super-secret-123',
    });
  }

  /**
   * Este metodo se ejecuta automaticamente
   *SOLO SI:
    - el token existe
    - el token no esta expirado
    - la firma es valida
   *
   */
  // si el token es valido, Passport llama a este metodo
  async validate(payload: { username: string }): Promise<User> {
    // extrae usernme del payload del JWT
    const { username } = payload;

    // busca el usuario en la DB
    const user = await this.userRepository.findOneBy({ username });

    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
