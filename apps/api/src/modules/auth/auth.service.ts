import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    // Verificar se usuário já existe
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      throw new ConflictException('Email already registered');
    }

    // Hash da senha
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(dto.password, saltRounds);

    // Criar usuário
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName,
      },
    });

    // Se tenantSlug fornecido, associar ao tenant
    // Se não, criar tenant para o usuário (primeiro acesso)
    let tenantId = dto.tenantSlug;

    if (!tenantId) {
      // Criar tenant padrão
      const tenant = await this.prisma.tenant.create({
        data: {
          name: `${user.firstName}'s Church`,
          slug: `${user.firstName.toLowerCase()}-church-${Date.now()}`,
        },
      });
      tenantId = tenant.id;
    } else {
      // Buscar tenant por slug
      const tenant = await this.prisma.tenant.findUnique({
        where: { slug: dto.tenantSlug },
      });
      if (!tenant) {
        throw new UnauthorizedException('Tenant not found');
      }
      tenantId = tenant.id;
    }

    // Garantir que tenantId existe
    const finalTenantId = tenantId!;

    // Criar membership com role admin (primeiro usuário = admin)
    const membershipCount = await this.prisma.membership.count({
      where: { tenantId: finalTenantId },
    });

    const role = membershipCount === 0 ? 'admin' : 'member';

    await this.prisma.membership.create({
      data: {
        userId: user.id,
        tenantId: finalTenantId,
        role,
      },
    });

    // Gerar tokens
    const tokens = this.generateTokens(user.id, finalTenantId, role);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      tenant: {
        id: tenantId,
      },
      ...tokens,
    };
  }

  async login(dto: LoginDto) {
    // Buscar usuário
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Buscar membership
    const membership = await this.prisma.membership.findFirst({
      where: {
        userId: user.id,
        tenant: {
          slug: dto.tenantSlug,
        },
      },
      include: {
        tenant: true,
      },
    });

    if (!membership) {
      throw new UnauthorizedException('No access to this tenant');
    }

    // Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    // Gerar tokens
    const tokens = this.generateTokens(user.id, membership.tenantId, membership.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      tenant: {
        id: membership.tenantId,
        name: membership.tenant.name,
        slug: membership.tenant.slug,
      },
      role: membership.role,
      ...tokens,
    };
  }

  generateTokens(userId: string, tenantId: string, role: string) {
    const payload = {
      sub: userId,
      tenantId,
      role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '30d'),
    });

    return { accessToken, refreshToken };
  }

  async validateToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      return null;
    }
  }
}
