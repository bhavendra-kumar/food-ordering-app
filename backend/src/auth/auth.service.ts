import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginInput, SignupInput } from './dto/auth.input';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signup(input: SignupInput) {
    const existing = await this.usersService.findByEmail(input.email);
    if (existing) {
      throw new BadRequestException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = await this.usersService.createUser({ ...input, password: hashedPassword });
    return this.createAuthResponse(user);
  }

  async login(input: LoginInput) {
    const user = await this.usersService.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const validPassword = await bcrypt.compare(input.password, user.password);
    if (!validPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.createAuthResponse(user);
  }

  private createAuthResponse(user: { id: string; email: string; role: string; country: string; name: string }) {
    const payload = { sub: user.id, email: user.email, role: user.role, country: user.country };
    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }
}
