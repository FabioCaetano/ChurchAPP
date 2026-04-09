# Decisões Técnicas — EcclesiaOS MVP

## 1. Por que Monólito Modular?

**Decisão:** Um único deploy NestJS com módulos bem definidos.

**Por quê:**
- Time pequeno (1-3 devs no MVP) não precisa de complexidade distribuída
- Deploy único = CI/CD simples
- Debugging trivial (stack trace completo, sem tracing distribuído)
- Testes de integração fáceis
- Eventos internos via EventEmitter são síncronos e confiáveis no mesmo processo

**Quando mudar:**
- Quando um módulo tiver carga independente (ex.: IA com GPU)
- Quando o time crescer para 8+ devs
- Quando precisar escalar partes do sistema separadamente

**Trade-off assumido:** O monólito vai crescer. Com boa organização de módulos, isso é gerenciável até ~50-100k linhas.

---

## 2. Por que Prisma ORM?

**Decisão:** Prisma como ORM em vez de TypeORM, Sequelize, ou SQL puro.

**Por quê:**
- Type safety completo — erros de query aparecem no compile time
- Migrations automáticas e versionadas
- Schema declarativo legível como documentação
- DX superior (autocomplete, IntelliSense)
- Seed em TypeScript

**Trade-off assumido:**
- Queries muito complexas podem precisar de raw SQL (Prisma suporta `$queryRaw`)
- Menos controle fino sobre SQL gerado (aceitável para MVP)

---

## 3. Por que Zustand no frontend?

**Decisão:** Zustand em vez de Redux, Context API pura, ou Recoil.

**Por quê:**
- Boilerplate mínimo — 10x menos código que Redux
- Funciona com React 19 sem issues
- Persistência nativa (middleware `persist`)
- Sem provider wrapping (diferente de Context)
- Fácil de testar

**Trade-off assumido:**
- DevTools não são tão ricas quanto Redux (mas existem)
- Para estado global simples (auth, tenant), é mais que suficiente

---

## 4. Por que essa estrutura de pastas?

```
apps/api/src/modules/<modulo>/
├── <modulo>.module.ts
├── <modulo>.service.ts
├── <modulo>.controller.ts
└── dto/
    ├── create-<entity>.dto.ts
    └── update-<entity>.dto.ts
```

**Por quê:**
- Cada módulo é self-contained
- Fácil extrair para microsserviço no futuro (basta copiar a pasta)
- Convenção consistente — qualquer dev encontra o código
- DTOs separados para validação clara

**Alternativa considerada:** Feature folders com tudo inline. Rejeitada porque DTOs merecem isolamento.

---

## 5. Por que PostgreSQL e não MongoDB?

**Decisão:** Banco relacional com JSONB para flexibilidade.

**Por quê:**
- Dados de igreja são altamente relacionais (pessoa ↔ grupo ↔ culto ↔ doação)
- ACID é essencial (escalas, finanças)
- JSONB permite campos customizáveis sem ALTER TABLE
- Row-Level Security nativo para multi-tenant
- Full-text search built-in (suficiente para MVP)
- Prisma funciona melhor com SQL

**Trade-off assumido:**
- Schema migrations precisam de planejamento
- Menos flexível que NoSQL para dados não estruturados (mas JSONB resolve 95%)

---

## 6. Isolamento Multi-tenant

**Abordagem:** `tenantId` em toda tabela + aplicação filtra por tenant.

**Por quê:**
- Simples de implementar e entender
- PostgreSQL Row-Level Security pode ser ativado depois para segurança extra
- Sem overhead de conexão (diferente de DB por tenant)
- Backups únicos (mais simples)

**Garantias contra vazamento:**
1. `TenantGuard` injeta `tenantId` do JWT no request
2. `@TenantId()` decorator extrai tenantId nos controllers
3. Services sempre recebem `tenantId` como primeiro parâmetro
4. Queries usam `{ tenantId, ... }` em todo `where`
5. Review de código verifica vazamentos

**Quando melhorar:** Ativar RLS no PostgreSQL quando sistema estiver estável.

---

## 7. RBAC Simples

**Decisão:** 3 roles fixas (admin, leader, member) com `@Roles()` decorator.

**Por quê:**
- MVP não precisa de permissões granulares configuráveis
- Roles fixas são fáceis de auditar
- `@Roles('admin', 'leader')` é declarativo e legível
- Pode evoluir para permissões por recurso depois

**Trade-off assumido:**
- Sem permissões por campo/objeto no MVP
- Líder de grupo não tem escopo restrito ainda (vê todos os grupos)

---

## 8. Event Bus Interno

**Decisão:** EventEmitter2 do NestJS para eventos síncronos.

**Por quê:**
- Zero infraestrutura extra
- Funciona no monólito sem configuração
- Fácil de testar
- Pode ser migrado para BullMQ/RabbitMQ depois sem mudar a lógica de negócio

**Trade-off assumido:**
- Eventos são síncronos (se handler falha, operação principal falha)
- Sem retry automático (precisa implementar no handler)

---

## 9. Validação com class-validator

**Decisão:** DTOs com decorators em vez de Zod ou Joi.

**Por quê:**
- Integração nativa com NestJS (ValidationPipe)
- Mesma linguagem (TypeScript) — tipos compartilhados
- Validação automática no controller
- Mensagens de erro padronizadas

**Trade-off assumido:**
- DTOs duplicados (frontend usa tipos TypeScript separados)
- Poderia usar Zod no futuro com `zod-validation-pipe`

---

## 10. Tailwind + Componentes Próprios

**Decisão:** TailwindCSS com componentes UI simples (não usar shadcn/ui completo no MVP).

**Por quê:**
- Controle total do design
- Bundle menor (sem dependência extra)
- Fácil customizar
- shadcn/ui pode ser adicionado depois

**Trade-off assumido:**
- Reimplementar componentes que shadcn já resolve
- Menos componentes prontos (aceitável para MVP com poucas telas)
