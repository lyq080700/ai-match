import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validatePhone(phone: string): Promise<{ id: string; phone: string } | null> {
    if (phone) {
      return { id: phone, phone };
    }
    return null;
  }

  async login(user: { id: string; phone: string }) {
    const payload = { sub: user.id, phone: user.phone };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: user.id, phone: user.phone },
    };
  }
}
