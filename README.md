# EcclesiaOS — Plataforma de Gestão Eclesiástica

> **MVP** — Auth + People + Groups + Services

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 15 + TypeScript + TailwindCSS + Zustand |
| Backend | NestJS + TypeScript + Prisma ORM |
| Database | PostgreSQL 16 |
| Cache/Filas | Redis 7 |
| Infra | Docker + Docker Compose |

## Arquitetura

Monorepo com monólito modular. Cada módulo é independente mas compartilha o mesmo deploy.

```
ecclesia-os/
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # Next.js frontend
├── packages/
│   └── types/        # TypeScript types compartilhados
└── infra/
    └── docker-compose.yml
```

## Getting Started

### 1. Start databases

```bash
pnpm docker:up
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Setup database

```bash
pnpm db:push      # Criar tabelas
pnpm db:seed      # Popular dados iniciais
```

### 4. Run

```bash
# Desenvolvimento (todos os apps)
pnpm dev

# Ou individualmente
pnpm dev:api      # API em http://localhost:3001
pnpm dev:web      # Web em http://localhost:3000
```

## Demo Credentials

Após rodar o seed:

- **Tenant Slug:** `igreja-modelo`
- **Email:** `admin@igrejamodelo.com`
- **Senha:** `admin123`

## API Endpoints (MVP)

### Auth
- `POST /api/auth/register` — Registrar novo usuário
- `POST /api/auth/login` — Login
- `POST /api/auth/refresh` — Refresh token

### People
- `GET /api/people` — Listar pessoas (paginado, com busca)
- `GET /api/people/:id` — Detalhes de uma pessoa
- `POST /api/people` — Criar pessoa
- `PUT /api/people/:id` — Atualizar pessoa
- `DELETE /api/people/:id` — Deletar pessoa
- `GET /api/people/:id/notes` — Notas da pessoa
- `POST /api/people/:id/notes` — Criar nota
- `GET /api/people/:id/timeline` — Timeline da pessoa
- `GET /api/people/admin/tags` — Listar tags
- `POST /api/people/admin/tags` — Criar tag

### Groups
- `GET /api/groups` — Listar grupos
- `GET /api/groups/:id` — Detalhes do grupo
- `POST /api/groups` — Criar grupo
- `PUT /api/groups/:id` — Atualizar grupo
- `DELETE /api/groups/:id` — Desativar grupo
- `GET /api/groups/:id/members` — Membros do grupo
- `POST /api/groups/:id/members` — Adicionar membro
- `DELETE /api/groups/:id/members/:personId` — Remover membro

### Services
- `GET /api/services/types` — Tipos de culto
- `POST /api/services/types` — Criar tipo de culto
- `GET /api/services` — Planos de culto
- `GET /api/services/:id` — Detalhes do plano
- `POST /api/services` — Criar plano
- `PUT /api/services/:id` — Atualizar plano
- `POST /api/services/:id/publish` — Publicar plano
- `GET /api/services/:id/assignments` — Voluntários do plano
- `POST /api/services/:id/assignments` — Atribuir voluntário
- `PUT /api/services/:id/assignments/:personId/status` — Atualizar status

## Multi-tenant

Todos os dados são isolados por `tenantId`. O tenant é identificado no JWT após login. **Nenhum dado vaza entre tenants** — cada query filtra obrigatoriamente por `tenantId`.

## RBAC

| Role | Permissões |
|------|-----------|
| `admin` | Acesso completo |
| `leader` | CRUD nos módulos do seu escopo |
| `member` | Leitura + ações pessoais |

## Decisões Técnicas

Ver `DECISOES_TECNICAS.md`

## Roadmap

Ver `ROADMAP.md`
# ChurchAPP
