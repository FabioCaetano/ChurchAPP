# Roadmap Técnico — EcclesiaOS MVP

## Sprint 1 — Fundação (Semana 1-2)

### Objetivo
Infraestrutura rodando + Auth funcional + Multi-tenant validado

### Tasks
- [x] Setup monorepo (pnpm workspaces + turbo)
- [x] Docker Compose (PostgreSQL + Redis)
- [x] Prisma schema com entidades core
- [x] NestJS ConfigModule + PrismaService
- [x] Auth: register + login + JWT
- [x] Multi-tenant: TenantGuard + @TenantId()
- [x] RBAC: RolesGuard + @Roles()
- [x] Frontend: Next.js setup + Tailwind
- [x] Frontend: Login page + Auth store (Zustand)
- [x] Seed com dados iniciais

### Critério de Pronto
- [x] `pnpm docker:up` sobe DBs
- [x] `pnpm db:push && pnpm db:seed` cria e popula banco
- [x] Login funciona com JWT
- [x] Tenant isolado (dados não vazam)
- [x] Frontend autentica e redireciona

---

## Sprint 2 — People Module (Semana 3-4)

### Objetivo
CRUD completo de pessoas com tags, notas e timeline

### Tasks Backend
- [x] People CRUD completo (service + controller + DTOs)
- [x] Tags CRUD + associação Pessoa-Tag
- [x] Notes CRUD (com isPrivate)
- [x] Timeline events automática
- [x] Busca com fuzzy (ILIKE no MVP)
- [x] Paginação com total
- [x] Eventos internos (person.created, person.updated)

### Tasks Frontend
- [x] Listagem de pessoas (tabela + busca + paginação)
- [x] Página de detalhes (profile + tags + notas + timeline)
- [x] Formulário de criação/edição
- [x] Badges de status coloridos

### Critério de Pronto
- [x] Criar, editar, deletar pessoa
- [x] Adicionar/remover tags
- [x] Criar notas
- [x] Ver timeline
- [x] Buscar pessoas por nome/email/telefone
- [x] Paginação funcional

---

## Sprint 3 — Groups Module (Semana 5-6)

### Objetivo
CRUD de grupos com gestão de membros

### Tasks Backend
- [x] Groups CRUD
- [x] Add/remove members (soft delete com leftAt)
- [x] Listar grupos com contagem de membros
- [x] Eventos internos (group.created, group.member.added)

### Tasks Frontend
- [x] Listagem de grupos (cards)
- [x] Detalhes do grupo com membros
- [x] Formulário de criação de grupo
- [x] Adicionar/remover membros

### Critério de Pronto
- [x] Criar grupo com líder
- [x] Adicionar/remover membros
- [x] Ver lista de membros por grupo
- [x] Desativar grupo

---

## Sprint 4 — Services Module (Semana 7-8)

### Objetivo
Planejamento de cultos com atribuição de voluntários

### Tasks Backend
- [x] Service types CRUD
- [x] Service plans CRUD
- [x] Volunteer assignment
- [x] Publish plan
- [x] Update assignment status
- [x] Eventos internos (service_plan.created, volunteer.assigned)

### Tasks Frontend
- [x] Listagem de planos de culto
- [x] Detalhes do plano com voluntários
- [x] Criar plano de culto
- [x] Atribuir voluntários
- [x] Alterar status (confirmar/recusar)

### Critério de Pronto
- [x] Criar tipo de culto
- [x] Criar plano de culto futuro
- [x] Atribuir voluntários por função
- [x] Publicar plano
- [x] Ver escala completa

---

## Sprint 5 — Polish + MVP Release (Semana 9-10)

### Objetivo
Polir UX, adicionar formulários faltando, testar end-to-end

### Tasks
- [ ] Formulário de criação de pessoa (modal ou página)
- [ ] Formulário de criação de grupo
- [ ] Formulário de criação de culto
- [ ] Validação de formulários (React Hook Form + Zod)
- [ ] Toast notifications (sucesso/erro)
- [ ] Loading states / skeletons
- [ ] Empty states com CTAs
- [ ] Responsividade mobile
- [ ] Testes E2E básicos (Playwright)
- [ ] Deploy staging (Railway/Render)
- [ ] Documentação de API (Swagger/OpenAPI)

### Critério de Pronto
- [ ] Fluxo completo: login → pessoas → grupos → cultos
- [ ] Mobile responsivo
- [ ] Sem erros no console
- [ ] Deploy staging acessível
- [ ] 3 usuários testam sem guidance

---

## Métricas de Sucesso do MVP

| Métrica | Target |
|---------|--------|
| Tempo de deploy | < 5 min |
| Testes passando | > 80% cobertura |
| Lighthouse performance | > 80 |
| Tempo de resposta API (p95) | < 200ms |
| Bugs críticos | 0 |
| Bugs menores | < 5 |

---

## Pós-MVP (Próximos Módulos)

### Fase 2 — Engagement (Meses 3-4)
- Events + Inscrições
- Communication + Campaigns
- Check-in (crianças)
- Dashboard Analytics

### Fase 3 — Intelligence (Meses 5-6)
- Workflows/Automações visuais
- IA: Sugestão de escalas
- IA: Health Score preditivo
- IA: Follow-up prioritário
- Busca avançada (Meilisearch)

### Fase 4 — Mature (Meses 7-9)
- Donations + Financeiro
- Pastoral/Follow-up management
- Content/Sermons
- App Mobile (React Native)
