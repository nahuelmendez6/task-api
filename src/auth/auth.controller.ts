import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthCredentialsDto } from './auth-credentials.dto';

@Controller('auth') // define el prefijo del endpoint
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  singnUp(@Body() authCredentialsDto: AuthCredentialsDto): Promise<void> {
    return this.authService.signUp(authCredentialsDto);
  }

  @Post('/signin')
  singIn(
    // Body extrae la informacion enviada en el cuerpo (payload)
    // de una peticion HTTP (POST, PUT o PATCH)
    @Body() authCredentialsDto: AuthCredentialsDto,
  ): Promise<{ accessToken }> {
    return this.authService.signIn(authCredentialsDto);
  }
}
