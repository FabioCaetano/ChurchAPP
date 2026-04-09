import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Decorator para extrair o tenantId do request.
 * Uso: getPeople(@TenantId() tenantId: string)
 */
export const TenantId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.tenantId;
  },
);
