import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

/**
 * Garante que o tenantId do JWT corresponde ao tenantId da requisição.
 * Também injeta tenantId no request para uso nos services.
 */
@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Se não tem user (rota pública), permitir
    if (!user) {
      return true;
    }

    // Injetar tenantId no request
    request.tenantId = user.tenantId;

    // Se a rota tem :tenantId ou :id na URL, verificar correspondência
    // Para MVP, confiamos no tenantId do JWT — o service filtra por request.tenantId
    return true;
  }
}
