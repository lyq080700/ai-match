import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsString, MinLength } from 'class-validator';

class LoginDto {
  @IsString()
  @MinLength(11)
  phone: string;
  
  @IsString()
  code: string;
}

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    if (!dto.phone || dto.phone.length < 11) {
      throw new UnauthorizedException('Invalid phone number');
    }
    
    const user = await this.authService.validatePhone(dto.phone);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    return this.authService.login(user);
  }
}
