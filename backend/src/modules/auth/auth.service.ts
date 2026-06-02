import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { UserRole } from 'src/common/enums/user-role.enum';
import { UserStatus } from 'src/common/enums/user-status.enum';
import { AuthUser } from 'src/common/interfaces/auth-user.interface';
import { UsersService } from '../users/users.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshToken } from './refresh-token.entity';

interface JwtPayload {
  sub: number;
  email: string;
  role: string;
  type: 'access' | 'refresh';
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmailWithPassword(dto.email);

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isValidPassword = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isValidPassword) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    if (user.status !== UserStatus.ATIVO) {
      throw new UnauthorizedException('Usuário inativo');
    }

    const { accessToken, refreshToken, refreshExpiresAt } = await this.generateTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    await this.refreshTokenRepository.save(
      this.refreshTokenRepository.create({
        userId: user.id,
        token: refreshToken,
        expiresAt: refreshExpiresAt,
      }),
    );

    const fullUser = await this.usersService.findById(user.id);

    return {
      accessToken,
      refreshToken,
      user: fullUser,
    };
  }

  async refresh(dto: RefreshDto) {
    const refreshEntity = await this.refreshTokenRepository.findOne({
      where: { token: dto.refreshToken },
    });

    if (!refreshEntity) {
      throw new UnauthorizedException('Refresh token inválido');
    }

    if (refreshEntity.expiresAt < new Date()) {
      await this.refreshTokenRepository.delete({ id: refreshEntity.id });
      throw new UnauthorizedException('Refresh token expirado');
    }

    let payload: JwtPayload;
    try {
      payload = this.jwtService.verify<JwtPayload>(dto.refreshToken, {
        secret: this.configService.get<string>('JWT_SECRET', 'super_secret_key'),
      });
    } catch {
      await this.refreshTokenRepository.delete({ id: refreshEntity.id });
      throw new UnauthorizedException('Refresh token inválido');
    }

    if (payload.type !== 'refresh') {
      throw new UnauthorizedException('Tipo de token inválido');
    }

    const { accessToken, refreshToken, refreshExpiresAt } = await this.generateTokens({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    });

    await this.refreshTokenRepository.delete({ id: refreshEntity.id });
    await this.refreshTokenRepository.save(
      this.refreshTokenRepository.create({
        userId: payload.sub,
        token: refreshToken,
        expiresAt: refreshExpiresAt,
      }),
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  async logout(authUser: AuthUser, refreshToken?: string): Promise<void> {
    if (refreshToken) {
      await this.refreshTokenRepository.delete({ token: refreshToken, userId: authUser.sub });
      return;
    }

    await this.refreshTokenRepository.delete({ userId: authUser.sub });
  }

  async register(dto: RegisterDto) {
    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      cpf: dto.cpf,
      phone: dto.phone,
      role: UserRole.CLIENTE,
      status: UserStatus.ATIVO,
    });

    const { accessToken, refreshToken, refreshExpiresAt } = await this.generateTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    await this.refreshTokenRepository.save(
      this.refreshTokenRepository.create({
        userId: user.id,
        token: refreshToken,
        expiresAt: refreshExpiresAt,
      }),
    );

    return { accessToken, refreshToken, user };
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<{ message: string }> {
    const user = await this.usersService.findByEmailWithPassword(dto.email);

    if (!user) {
      throw new NotFoundException('Nenhuma conta encontrada com este e-mail');
    }

    // TODO: integrar com serviço de e-mail para envio do link de redefinição
    return {
      message: 'Se este e-mail estiver cadastrado, você receberá as instruções em breve.',
    };
  }

  private async generateTokens(payload: Omit<AuthUser, 'role'> & { role: string }) {
    const jwtSecret = this.configService.get<string>('JWT_SECRET', 'super_secret_key');
    const accessExpiresIn = this.configService.get<string>('JWT_EXPIRES_IN', '1d');
    const refreshExpiresIn = this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN', '7d');

    const accessToken = await this.jwtService.signAsync(
      {
        ...payload,
        type: 'access',
      },
      {
        secret: jwtSecret,
        expiresIn: accessExpiresIn,
      },
    );

    const refreshToken = await this.jwtService.signAsync(
      {
        ...payload,
        type: 'refresh',
      },
      {
        secret: jwtSecret,
        expiresIn: refreshExpiresIn,
      },
    );

    const refreshExpiresAt = new Date(Date.now() + this.durationToMs(refreshExpiresIn));

    return {
      accessToken,
      refreshToken,
      refreshExpiresAt,
    };
  }

  private durationToMs(value: string): number {
    const match = value.match(/^(\d+)([smhd])$/);
    if (!match) {
      return 7 * 24 * 60 * 60 * 1000;
    }

    const amount = Number(match[1]);
    const unit = match[2];

    const multipliers: Record<string, number> = {
      s: 1000,
      m: 60 * 1000,
      h: 60 * 60 * 1000,
      d: 24 * 60 * 60 * 1000,
    };

    return amount * multipliers[unit];
  }
}
