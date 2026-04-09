/**
 * EVENTOS INTERNOS — EcclesiaOS MVP
 *
 * Estes eventos são emitidos internamente pelo sistema e podem ser
 * ouvidos por handlers para executar ações secundárias (envio de email,
 * criação de tarefas, logs, etc).
 *
 * Para o MVP, usamos EventEmitter2 do NestJS. No futuro, podemos
 * migrar para BullMQ jobs ou RabbitMQ sem alterar a lógica de negócio.
 */

// ==========================================
// PEOPLE EVENTS
// ==========================================

/**
 * person.created
 * Disparado quando uma nova pessoa é cadastrada.
 * Payload: { tenantId, personId, person }
 *
 * Uso possível:
 * - Criar tarefa de follow-up para visitante
 * - Enviar email de boas-vindas
 * - Aplicar tags automáticas via workflow
 */

/**
 * person.updated
 * Disparado quando dados de uma pessoa são alterados.
 * Payload: { tenantId, personId, changes }
 *
 * Uso possível:
 * - Registrar na timeline
 * - Atualizar health score
 */

/**
 * person.deleted
 * Disparado quando uma pessoa é removida.
 * Payload: { tenantId, personId }
 *
 * Uso possível:
 * - Limpar dados relacionados
 * - Registrar auditoria
 */

// ==========================================
// GROUP EVENTS
// ==========================================

/**
 * group.created
 * Disparado quando um novo grupo é criado.
 * Payload: { tenantId, groupId, group }
 *
 * Uso possível:
 * - Notificar supervisor
 * - Criar tags automáticas
 */

/**
 * group.member.added
 * Disparado quando uma pessoa entra num grupo.
 * Payload: { tenantId, groupId, personId, member }
 *
 * Uso possível:
 * - Registrar na timeline da pessoa
 * - Enviar boas-vindas ao grupo
 */

/**
 * group.member.removed
 * Disparado quando uma pessoa sai de um grupo.
 * Payload: { tenantId, groupId, personId }
 *
 * Uso possível:
 * - Registrar na timeline
 * - Verificar se grupo ficou sem líder
 */

// ==========================================
// SERVICE EVENTS
// ==========================================

/**
 * service_plan.created
 * Disparado quando um novo plano de culto é criado.
 * Payload: { tenantId, planId, plan }
 *
 * Uso possível:
 * - Disparar lembretes para voluntários
 */

/**
 * volunteer.assigned
 * Disparado quando voluntário é atribuído a um culto.
 * Payload: { tenantId, planId, personId, assignment }
 *
 * Uso possível:
 * - Enviar notificação push/email
 * - Registrar na timeline
 */

// ==========================================
// EXEMPLO DE HANDLER (para registrar em módulo futuro)
// ==========================================
/*
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class PersonEventHandler {
  constructor(private prisma: PrismaService) {}

  @OnEvent('person.created')
  async handlePersonCreated(payload: any) {
    // Exemplo: criar evento de timeline adicional
    // ou enviar email de boas-vindas
    console.log('📧 New person created:', payload.personId);
  }

  @OnEvent('group.member.added')
  async handleGroupMemberAdded(payload: any) {
    // Exemplo: enviar notificação ao líder do grupo
    console.log('👥 New member added to group:', payload.groupId);
  }
}
*/
