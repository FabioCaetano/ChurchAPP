# EcclesiaOS — Plataforma Completa de Gestão Eclesiástica

## Documentação de Modelagem de Produto e Sistema

**Versão:** 1.0 — Abril 2026
**Classificação:** Documento Fundacional de Produto
**Status:** Modelo Conceitual Completo

---

# A. VISÃO EXECUTIVA DO PRODUTO

## Nome Conceitual
**EcclesiaOS** — do grego *ekklesia* (igreja/assembléia) + *OS* (sistema operacional).

## Proposta de Valor
Plataforma unificada, inteligente e adaptável que transforma complexidade operacional da igreja em fluidez, permitindo que líderes foquem em pessoas — não em planilhas, WhatsApp desconexos e processos manuais.

## Problemas Reais Resolvidos

| Problema | Impacto Atual | Solução EcclesiaOS |
|----------|--------------|-------------------|
| Dados fragmentados em planilhas e apps dispersos | Informação perdida, duplicação | Base única de pessoas com timeline unificada |
| Escalas manuais com conflitos | Cultos desorganizados, voluntários sobrecarregados | Escala inteligente com IA + lembretes automáticos |
| Visitantes sem follow-up | Perda de 60-80% após primeira visita | Pipeline automatizado com SLA |
| Comunicação fragmentada | Mensagens perdidas, redundância | Central omnichannel com segmentação |
| Líderes sem visão de engajamento | Decisões por intuição | Dashboards com sinais de saúde ministerial |
| Doações sem rastreabilidade | Falta de transparência | Módulo financeiro completo |
| Grupos morrendo silenciosamente | Sem acompanhamento | Health score com alertas proativos |
| Onboarding demorado | Barreira de entrada alta | Wizard + templates por denominação |

## Diferenciais vs Planning Center

| Dimensão | Planning Center | EcclesiaOS |
|----------|----------------|------------|
| Integração entre módulos | Desconexos | Base unificada com eventos cruzados |
| IA | Inexistente | Assistiva em 12+ cenários |
| Automação | Triggers básicos | Motor visual rico |
| UX | Funcional mas densa | Coesa, mobile-first |
| Personalização | Rígida | Formulários e workflows customizáveis |
| Relatórios | Básicos | Insights automáticos + ações derivadas |
| Preço | Alto | Escalonado com free tier |
| Contexto local | Foco EUA | Multi-idioma, fiscalidade local |
| Portal do membro | Limitado | App nativo completo |
| API | REST básica | API-first + webhooks + GraphQL |

## Público-Alvo

| Segmento | Tamanho | Prioridade |
|----------|---------|------------|
| Pequenas | 50–300 membros | Alta — volume, porta de entrada |
| Médias | 300–1.500 membros | Alta — sweet spot |
| Grandes | 1.500–10.000 membros | Média-Alta — referência |
| Multi-campus | 10.000+ | Média — fase 2+ |
| Denominações | Multi-igreja | Baixa-Média — fase 3+ |

## Visão de Produto

| Horizonte | Tempo | Objetivo |
|-----------|-------|----------|
| Curto | 0–6 meses | MVP: Core, Pessoas, Grupos, Escalas, Cultos, Portal |
| Médio | 6–18 meses | IA, automações, financeiro, app, analytics |
| Longo | 18–36 meses | Marketplace, multi-igreja, IA preditiva avançada |

---

# B. ANÁLISE CRÍTICA DO PLANNING CENTER

## Forças
- Brand consolidado e reconhecido
- Ecossistema amplo de módulos
- API disponível para integrações
- Plataforma estável, uptime alto
- Apps móveis funcionais

## Fraquezas Reais

| Fraqueza | Impacto | Oportunidade para EcclesiaOS |
|----------|---------|------------------------------|
| UX inconsistente entre módulos | Cada módulo parece produto diferente | Design system coeso do dia 1 |
| Curva de aprendizado acentuada | Requer treinamento significativo | Onboarding wizard + templates |
| Dados não fluem naturalmente | Info em um módulo não alimenta outros | Base de pessoas unificada |
| Preços altos | Proibitivo para igrejas pequenas | Pricing acessível com free tier |
| Relatórios limitados | Pouca profundidade analítica | Analytics com insights automáticos |
| Sem IA | Nenhuma inteligência assistiva | IA em 12+ cenários operacionais |
| Automações básicas | Sem motor visual de workflows | Motor IFTTT-like acessível |
| Rígido | Formulários limitados | Campos e workflows customizáveis |
| Foco americano | Não adapta cultura local | Multi-idioma, práticas locais |
| Sem health scores | Sem alertas proativos | Scores de engajamento e risco |
| Sem funil de relacionamento | Gestão reativa | Pipeline visitante→membro→líder |

## O Que NÃO Copiar
- Fragmentação de módulos como produtos separados
- Pricing punitivo para pequenos
- UX inconsistente entre módulos
- Ausência de automações avançadas
- Relatórios superficiais bonitos mas não acionáveis
- Rigidez de formulários e processos
- Onboarding manual e denso

## O Que Vale como Inspiração
- Estrutura modular (mas com base unificada)
- API disponível (expandir para GraphQL + webhooks)
- App móvel (fazer mobile-first de verdade)
- Check-in para crianças (ampliar com histórico familiar)
- Planejamento de serviços (adicionar IA)

---

# C. PRINCÍPIOS DO NOVO SISTEMA

| # | Princípio | Explicação |
|---|-----------|------------|
| 1 | **Base Única de Pessoas** | Toda informação reside em um único perfil unificado. Módulos são visões diferentes da mesma entidade, não silos. |
| 2 | **Módulos Desacoplados mas Integrados** | Cada módulo é independente em deploy, mas compartilha dados via eventos e camada de domínio comum. |
| 3 | **Mobile-First, Não Mobile-Adaptado** | Cada tela projetada primeiro para 375px, depois expandida para desktop. |
| 4 | **AI-First com Supervisão Humana** | IA sugere, humano decide. Nenhuma ação crítica executada autonomamente sem revisão. |
| 5 | **Automação sem Complexidade** | Motor visual acessível: gatilho → condição → ação. Sem código. Qualquer líder configura em 5 min. |
| 6 | **Low-Friction Onboarding** | Conta + wizard de 10 perguntas + import CSV = operacional em 15 minutos. |
| 7 | **Multi-Campus / Multi-Ministério** | Desde o dia 1, com permissões escopadas por contexto. |
| 8 | **Auditoria e Rastreabilidade** | Toda ação sensível registrada: quem, o quê, quando, estado anterior. Impersonation logado. |
| 9 | **Relatórios Acionáveis** | Cada métrica deriva em pelo menos uma ação. Dashboard sem CTA é inútil. |
| 10 | **API-First** | Tudo possível na UI é possível via API. Webhooks para todos os eventos relevantes. |
| 11 | **Privacy by Design** | Consentimento explícito, direito a esquecimento, criptografia, dados sensíveis com proteção extra. |
| 12 | **Flexibilidade com Simplicidade** | Customizável mas não exige. Templates prontos funcionam. Customização é opt-in. |

---

# D. MÓDULOS DO SISTEMA

## Visão Arquitetural

```
┌──────────────────────────────────────────────────────────────┐
│                    ECCLESIA OS — CORE                        │
│  ┌───────────┐  ┌──────────┐  ┌──────────┐  ┌────────────┐ │
│  │  PEOPLE   │  │   ORG    │  │ AUTH &   │  │ EVENT BUS  │ │
│  │   CRM     │  │  CONFIG  │  │   RBAC   │  │ (interno)  │ │
│  └───────────┘  └──────────┘  └──────────┘  └────────────┘ │
└──────────────────────────────────────────────────────────────┘
                              │
    ┌───────┬───────┬───────┬─┴─┬───────┬───────┬───────┐
    │   1   │   2   │   3   │   │   13  │   14  │   15  │
    │People │Servic.│Volunt.│...│Content│Pastoral│  AI   │
    └───────┴───────┴───────┴───┴───────┴───────┴───────┘
```

---

## 1. CORE / PEOPLE / CRM DA IGREJA

### Objetivo
Base central de dados de pessoas — coração do sistema. Todo módulo referencia este.

### Funcionalidades Principais
- Cadastro completo (nome, foto, contato, endereço, status)
- Perfil unificado com timeline de todas as interações
- Household/Família com agrupamento automático e manual
- Tags e categorias flexíveis
- Campos customizáveis por igreja
- Busca avançada multi-critério
- Importação CSV com mapeamento de colunas
- Merge de duplicatas com detecção inteligente
- Histórico de status com rastreabilidade
- Notas e observações vinculadas

### Funcionalidades Avançadas
- **Health Score** calculado automaticamente (engajamento)
- **Timeline unificada** de todas as atividades
- **Relacionamento gráfico** (família, grupo, ministério)
- **Funil de relacionamento** (Visitante → Frequentador → Membro → Líder)
- Alertas de desengajamento
- Documentos vinculados (certidões, formulários)
- Aniversariantes e datas relevantes

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-001 | Uma pessoa só pode existir uma vez (deduplicação por nome+telefone+email) |
| RG-002 | Status padrão: "visitante" (formulário) ou "membro" (importação) |
| RG-003 | Uma pessoa pertence a apenas 1 household por vez |
| RG-005 | Tags podem ser automáticas (workflow) ou manuais |
| RG-006 | Health Score recalculado a cada 24h ou após evento relevante |

### Eventos Disparados
`PersonCreated`, `PersonUpdated`, `PersonStatusChanged`, `PersonMerged`, `PersonTagged`, `PersonDeactivated`

### KPIs
- Taxa de duplicatas: < 2%
- Completude do perfil: > 80%
- Visitantes convertidos (90d): > 40%

### Oportunidades de IA
- Deduplicação inteligente com ML
- Sugestão de tags por padrão de comportamento
- Health Score preditivo
- Completude sugerida

### Dependências
Auth & RBAC, Event Bus, Grupos, Presença, Doações

---

## 2. CULTOS / SERVICES / LITURGY PLANNING

### Objetivo
Planejar, organizar e documentar cultos e serviços religiosos.

### Funcionalidades Principais
- Calendário de cultos (semanal/mensal)
- Templates de culto reutilizáveis
- Plano de culto com data, horário, local, equipe
- Link com escalas de voluntários
- Registro de pregações (pregador, série, referências)
- Notas de produção (checklist)
- Recorrência de cultos
- Histórico completo

### Funcionalidades Avançadas
- **IA sugere** estrutura de culto baseada em série/histórico
- **Sugestão de músicas** compatível com tema e tempo litúrgico
- Alerta de conflito de equipes
- Tempo estimado do culto
- Plano compartilhado (link para voluntários)
- Attachments (letras, partituras, slides)
- Replicação multi-campus

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-010 | Culto precisa ter pelo menos 1 responsável |
| RG-011 | Não pode ser publicado sem equipe mínima |
| RG-013 | Pregação vinculada a 1 culto e 1 pregador |
| RG-014 | Culto recorrente gera instâncias individuais editáveis |

### Eventos
`ServicePlanCreated`, `ServicePlanUpdated`, `ServicePlanPublished`, `ServicePlanCancelled`, `SermonCreated`

### KPIs
- Cultos planejados com 7d antecedência: > 80%
- Conflitos de equipe: < 5%
- Pregações com dados completos: > 90%

---

## 3. VOLUNTÁRIOS / ESCALAS

### Objetivo
Gerenciar voluntários, funções, disponibilidade e escalas.

### Funcionalidades Principais
- Cadastro de funções/cargos disponíveis
- Perfil de voluntário (funções, competências, disponibilidade)
- Escala manual ou automática
- Confirmação de presença via app
- Troca de plantão entre voluntários
- Notificações e lembretes
- Histórico de serviço
- Calendário de indisponibilidade

### Funcionalidades Avançadas
- **Auto-escala com IA** otimizada respeitando regras
- **Predição de faltas** por voluntário
- Balanceamento de carga (alerta de sobrecarga)
- Rotação inteligente e justa
- Substituição automática sugerida
- Skills matrix
- Trilha de formação por função
- Reconhecimento com badges e marcos

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-020 | Sem escala em 2 funções simultâneas |
| RG-021 | Sem escala em data indisponível |
| RG-022 | Mínimo 2 voluntários por função crítica (berçário) |
| RG-023 | Escala publicada com mínimo 7 dias de antecedência |
| RG-025 | Falta 3x seguida → revisão com líder |
| RG-026 | Carga máx: 2x/mês na mesma função |

### Eventos
`VolunteerAssigned`, `VolunteerConfirmed`, `VolunteerDeclined`, `TeamSwapRequested`, `TeamSwapCompleted`, `VolunteerNoShow`

### KPIs
- Confirmação: > 85%
- Absenteísmo: < 10%
- Vagas preenchidas: > 90%
- Carga média: 1.5-2.5/mês

---

## 4. GRUPOS / CÉLULAS / DISCIPULADO

### Objetivo
Gerenciar grupos pequenos, células, classes e discipulado.

### Funcionalidades Principais
- CRUD de grupos com tipos e tags
- Membros com roles (líder, co-líder, membro)
- Reuniões com presença, notas, próximos passos
- Materiais e currículos anexados
- Capacidade e visibilidade (público/privado)
- Busca de grupos por perfil e localização
- Tags de fase (novo, estabelecido, multiplicação)

### Funcionalidades Avançadas
- **Health Score do grupo** (frequência, engajamento, vitalidade)
- Alerta de grupo enfraquecendo
- **Match IA** pessoa-grupo ideal
- Pipeline de multiplicação guiado
- Curriculum tracker por fase
- Geolocalização em mapa
- Hierarquia de grupos (supervisor/área)

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-030 | Todo grupo precisa ter 1 líder ativo mínimo |
| RG-031 | Sem reunião há 30d → alerta |
| RG-032 | Sem reunião há 60d → flagged para revisão |
| RG-033 | Líder removido → pede reatribuição imediata |
| RG-034 | Capacidade > 12 → sugere multiplicação |

### Eventos
`GroupCreated`, `GroupMemberAdded`, `GroupMemberRemoved`, `GroupLeaderChanged`, `GroupMeetingRecorded`, `GroupHealthAlert`

### KPIs
- Grupos ativos (reunião 30d): > 85%
- Cobertura de membros em grupos: > 70%
- Health Score médio: > 60
- Retenção 90d: > 80%

---

## 5. EVENTOS / INSCRIÇÕES

### Objetivo
Gerenciar eventos com inscrições, pagamentos e acompanhamento.

### Funcionalidades Principais
- CRUD de eventos com capacidade e local
- Formulário de inscrição customizável
- Lotes de preços (early bird, normal)
- Pagamento integrado (gateway)
- Lista de inscritos com exportação
- Check-in por QR code
- Comunicação com inscritos
- Certificados automáticos

### Funcionalidades Avançadas
- Página pública do evento (landing page)
- Códigos de desconto
- Lista de espera automática
- Inscrição em grupo/família
- Vínculo automático com grupo
- Feedback pós-evento
- Analytics de conversão

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-040 | Bloqueia inscrição quando lotado |
| RG-041 | Confirmação só após pagamento |
| RG-043 | Check-in ±30min do horário |
| RG-044 | Menores precisam de responsável |

### Eventos
`EventCreated`, `EventPublished`, `RegistrationSubmitted`, `RegistrationConfirmed`, `EventCheckIn`, `EventCompleted`

### KPIs
- Conversão: > 15%
- Presença: > 80%
- Satisfação: > 4.0/5

---

## 6. CHECK-IN / PRESENÇA / CRIANÇAS

### Objetivo
Presença em cultos/eventos com foco em segurança infantil.

### Funcionalidades Principais
- Check-in de culto e eventos
- Check-in de crianças com geração de etiqueta
- Parent matching (só autorizado retira)
- Check-in por QR code ou busca manual
- Presença automática por geofencing
- Histórico de presença por pessoa
- Ausências marcadas com motivo

### Funcionalidades Avançadas
- Safety alerts (alergias, restrições)
- Ratio monitor (capacidade de salas)
- Staff-to-child ratio seguro
- Check-in familiar (vincula família)
- Predição de fluxo de check-in
- Self-service kiosk mode
- Badge de primeira visita
- Attendance streaks

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-050 | Criança só retirada por autorizado |
| RG-051 | Sala não excede capacidade |
| RG-052 | Ratio: 1:5 (berçário), 1:8 (pré-escola) |
| RG-053 | Alergias em destaque na etiqueta |
| RG-054 | Check-in criança → presença dos pais auto |

### Eventos
`AttendanceRecorded`, `ChildCheckIn`, `ChildCheckOut`, `CapacityAlert`, `SafetyAlert`

### KPIs
- Presença semanal: > 50%
- Tempo check-in: < 3 min
- Incidentes segurança: 0

---

## 7. DOAÇÕES / FINANÇAS

### Objetivo
Contribuições, dízimos, ofertas, fundos e prestação.

### Funcionalidades Principais
- Registro manual e via gateway
- Múltiplos fundos (dízimo, missões, construção)
- Doações recorrentes
- Extrato do doador
- Recibos automáticos por e-mail
- Gateway integrado (Stripe, PagSeguro, Pix)
- Relatórios financeiros

### Funcionalidades Avançadas
- Campanhas com meta visual e progresso
- Doação anônima
- Multi-moeda
- **Previsão de receita por IA**
- Alerta de doador em risco
- Journeys de doador
- Reconciliação bancária automática
- Prestação automatizada
- Export contábil

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-060 | Toda doação tem fundo designado |
| RG-062 | Recibo gerado automaticamente |
| RG-063 | Dados financeiros restritos a roles específicos |
| RG-064 | Reembolsos precisam aprovação dupla |
| RG-065 | Relatório imutável após fechamento |

### Eventos
`DonationCreated`, `DonationRecurringScheduled`, `DonationRefunded`, `DonorMilestone`, `CampaignUpdated`

### KPIs
- Doadores recorrentes: > 50%
- Retenção 6m: > 75%
- Transparência: 100%

---

## 8. COMUNICAÇÃO / MENSAGENS / CAMPANHAS

### Objetivo
Centralizar comunicação interna e externa, segmentada.

### Funcionalidades Principais
- E-mail, push notifications, SMS
- Segmentação por tags, grupo, campus
- Templates reutilizáveis
- Agendamento de envios
- Central de mensagens interna
- Anúncios no portal

### Funcionalidades Avançadas
- **Journey Builder** visual (node-based)
- A/B Testing (assunto, conteúdo, horário)
- Analytics de entrega (abertura, clique)
- **IA generativa de conteúdo**
- Multi-canal orchestration
- Respostas automáticas
- Newsletter builder
- Comunicação bidirecional

### Regras de Negócio
| Regra | Descrição |
|-------|-----------|
| RG-070 | Opt-in obrigatório |
| RG-071 | Limite: máx 4 push/semana, 2 e-mail/semana |
| RG-072 | Unsubscribe obrigatório e imediato |
| RG-073 | Líderes comunicam só seu escopo |

### Eventos
`CampaignSent`, `CampaignOpened`, `CampaignClicked`, `CampaignBounced`, `JourneyStarted`, `JourneyCompleted`

### KPIs
- Abertura: > 35%
- Clique: > 15%
- Unsubscribe: < 1%
- Entregabilidade: > 95%

---

## 9. PORTAL DO MEMBRO / APP

### Objetivo
Interface pessoal e interativa do membro com a igreja.

### Funcionalidades Principais
- Perfil pessoal
- Minhas escalas (confirmar/recusar)
- Meus grupos e eventos
- Minhas doações e recibos
- Calendário da igreja
- Sermões e conteúdos
- Pedidos de oração
- Notificações push
- Check-in mobile

### Funcionalidades Avançadas
- Timeline pessoal com resumo semanal
- **Next Best Action por IA**
- Chat com líder
- Devocional diário
- Explorar voluntariado
- Família vinculada
- Gamificação suave (badges)

### KPIs
- MAU: > 60%
- Confirmações via app: > 70%
- Retenção D30: > 50%

---

## 10. DASHBOARD EXECUTIVO / ANALYTICS

### Objetivo
Visão clara e acionável da saúde da igreja.

### Funcionalidades Principais
- Métricas consolidadas de todos os módulos
- Filtros por campus, ministério, período
- Trend lines e drill-down
- Alertas visuais (vermelho/amarelo/verde)
- Comparação de períodos
- Export CSV/PDF

### Funcionalidades Avançadas
- **Insights automáticos por IA**
- Projeções preditivas
- Benchmarks (anonimizados)
- Customização de widgets
- Dashboards por perfil
- Scheduled reports por e-mail
- API de analytics para BI externo

### Regras
- Atualização mín. a cada 4h
- Métricas financeiras restritas
- Insights de IA marcados como "sugestão"

---

## 11. WORKFLOWS / AUTOMAÇÃO

### Objetivo
Motor de automação visual sem código: trigger → condition → action.

### Funcionalidades Principais
- Builder visual drag-and-drop
- Triggers de todos os eventos do sistema
- Condições (tags, campos, datas, campus)
- Ações (criar tarefa, enviar mensagem, adicionar tag, mudar status)
- Delays entre steps
- Modo de teste antes de ativar
- Logs de execução completos
- Templates prontos

### Funcionalidades Avançadas
- Webhook actions (chamar API externa)
- Branching (se/então/senão múltiplo)
- Loops (para cada item)
- Sub-workflows reutilizáveis
- Variáveis entre steps
- Rate limiting
- Retry com backoff exponencial
- Step de aprovação humana

### Regras
| Regra | Descrição |
|-------|-----------|
| RG-100 | Workflow só executa dentro do escopo do criador |
| RG-101 | Máximo 50 steps por workflow |
| RG-102 | Logs retidos por 90 dias |
| RG-103 | Workflow desativado após 10 falhas consecutivas |
| RG-104 | Approval step pausa execução até decisão |

### Eventos
`WorkflowExecuted`, `WorkflowFailed`, `WorkflowApprovalPending`, `WorkflowApprovalResolved`

### KPIs
- Workflows ativos por igreja: > 3
- Taxa de sucesso: > 95%
- Tempo médio de execução: < 30s

---

## 12. ADMINISTRAÇÃO / PERMISSÕES / GOVERNANÇA

### Objetivo
Configuração do sistema, controle de acesso e auditoria.

### Funcionalidades Principais
- Gestão de usuários e roles
- Permissões granulares por módulo
- Permissões por escopo (campus, ministério, grupo)
- Configurações da igreja (nome, logo, campus)
- Campos customizados globais
- Templates de e-mail e SMS
- Políticas de retenção de dados
- Logs de auditoria
- Impersonation com auditoria
- Feature flags

### Funcionalidades Avançadas
- RBAC + ABAC combinados
- Herança de permissões
- Grupos de permissões
- Delegação temporária de poderes
- Approval workflow para ações sensíveis
- Audit trail imutável
- Data export para compliance
- Políticas de senha configuráveis
- MFA obrigatório por role
- SSO/SAML para enterprise

### Modelo de Permissões
```
Permission = {
  resource: "people" | "services" | "groups" | ...
  action: "read" | "create" | "update" | "delete" | "export"
  scope: {
    type: "all" | "campus" | "ministry" | "group"
    ids: [1, 3, 5]
  }
}

Role = {
  name: "Líder de Louvor",
  permissions: [Permission, ...],
  inheritable: true
}

User = {
  person_id: ...,
  roles: [Role, ...],
  mfa_enabled: boolean,
  last_login: datetime
}
```

### KPIs
- Roles configurados corretamente: 100%
- Impersonations auditadas: 100%
- MFA ativado em roles admin: > 90%

---

## 13. CONTEÚDO / SERMÕES / ARQUIVOS / BIBLIOTECA

### Objetivo
Central de conteúdo da igreja — sermões, estudos, documentos, mídia.

### Funcionalidades Principais
- Biblioteca de sermões (áudio, vídeo, texto)
- Séries de pregação
- Documentos e arquivos organizados
- Categorias e tags
- Busca full-text
- Controle de versões de arquivos
- Embed e links compartilháveis

### Funcionalidades Avançadas
- Transcrição automática de sermões (IA)
- Resumo automático de sermão
- Busca por tema/palavra no conteúdo transcrito
- Player integrado com timestamps
- Downloads controlados
- Direitos de acesso por conteúdo

### Eventos
`ContentUploaded`, `ContentPublished`, `ContentDownloaded`, `SermonTranscribed`

### KPIs
- Sermões com transcrição: > 70%
- Conteúdo acessado/mês: trend positiva

---

## 14. PASTOREIO / ACOMPANHAMENTO / FOLLOW-UP

### Objetivo
Gestão de cuidado pastoral — visitantes, novos membros, crises, discipulado.

### Funcionalidades Principais
- Pipeline de follow-up (kanban)
- Tarefas pastorais com prioridade e prazo
- Notas de aconselhamento (privadas)
- Visitas registradas
- Pedidos de oração com acompanhamento
- Casos pastorais com status
- Checklist de integração de novo membro

### Funcionalidades Avançadas
- **Priorização IA** de casos pastorais
- Alerta de membros em crise (sinais de desengajamento)
- Timeline pastoral consolidada
- Métricas de cuidado
- Follow-up de visitantes com SLA
- Encaminhamento entre pastores
- Confidencialidade granular (só pastor vê)

### Regras
| Regra | Descrição |
|-------|-----------|
| RG-120 | Notas pastorais são privadas ao pastor e designados |
| RG-121 | Visitante sem follow-up em 7d → alerta |
| RG-122 | Caso pastoral sensível requer criptografia extra |
| RG-123 | Membro com sinais de crise → priorização automática |

### Eventos
`FollowUpCaseCreated`, `PastoralNoteAdded`, `VisitRecorded`, `CaseEscalated`, `CaseResolved`

### KPIs
- Visitantes com follow-up 7d: > 80%
- Casos resolvidos: > 70%
- Tempo médio de resolução: < 14d

---

## 15. IA ASSISTIVA / COPILOTO MINISTERIAL

### Objetivo
Camada de inteligência artificial que assiste líderes em operações, decisões e acompanhamento.

### Princípios
- IA sempre sugere, nunca decide sozinha
- Toda sugestão é explicável
- Aprovação humana obrigatória para ações críticas
- Dados sensíveis tratados com cuidado extra
- Sem viés discriminatório

### Funcionalidades

| Feature | Entrada | Processamento | Saída | Risco | Mitigação |
|---------|---------|---------------|-------|-------|-----------|
| Sugestão de escala | Histórico, disponibilidade, funções | Otimização combinatorial | Escala sugerida | Favoritismo | Transparência + override manual |
| Match pessoa-grupo | Perfil, localização, horários | Similarity scoring | Top 3 grupos sugeridos | Exclusão | Múltiplas sugestões + escolha humana |
| Health Score | Frequência, interações, tempo | Modelo ML | Score 0-100 | Rotulação | Score interno, não público |
| Follow-up prioritário | Visitantes, ausências, casos | Scoring de urgência | Lista priorizada | Negligência de casos não priorizados | Filtro manual disponível |
| Geração de comunicação | Contexto, tom, público | LLM | Draft de mensagem | Tom inadequado | Revisão obrigatória |
| Resumo de sermão | Áudio/texto do sermão | NLP | Resumo + temas | Perda de nuance | Sempre marca como "resumo automático" |
| Predição de receita | Histórico de doações | Time series | Projeção mensal | Ansiedade financeira | Intervalo de confiança exibido |
| Categorização de oração | Texto do pedido | Classificação NLP | Categoria + prioridade | Erro de classificação | Líder pode reclassificar |
| Insights de dashboard | Métricas do período | Anomaly detection | Alertas de tendência | Falso positivo | Marcado como "detecção automática" |
| Chatbot interno | Pergunta do admin | LLM + RAG | Resposta contextual | Alucinação | Base de conhecimento restrita + disclaimer |

### Arquitetura da Camada de IA
```
┌──────────────────────────────────────────────┐
│              AI COPILOT LAYER                 │
│  ┌─────────┐ ┌──────────┐ ┌───────────────┐  │
│  │Prompts  │ │Model     │ │Output         │  │
│  │Templates│ │Router    │ │Validator      │  │
│  │         │ │(LLM/ML)  │ │+ Explanation  │  │
│  └─────────┘ └──────────┘ └───────────────┘  │
│           │              │                    │
│  ┌────────┴──────────────┴────────────────┐  │
│  │         Feature Store + Vector DB      │  │
│  │  (dados contextualizados da igreja)    │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
```

### Cuidados Éticos
1. Nenhum dado pessoal sensível enviado a LLM externo sem anonymização
2. Modelos treinados com dados da igreja permanecem isolados por tenant
3. Explicabilidade obrigatória para todas as recomendações
4. Auditor de IA pode revisar prompts e outputs
5. Opt-out de features de IA disponível para cada igreja

---

# E. COMO ESTE SISTEMA SUPERA O PLANNING CENTER

## Diferenciais Concretos

| # | Diferencial | Como Funciona | Valor |
|---|-------------|--------------|-------|
| 1 | **Assistente de IA operacional** | Copiloto integrado que sugere escalas, follow-ups, comunicações | Redução de 40% no tempo operacional |
| 2 | **Automações visuais entre módulos** | Builder drag-and-drop conectando qualquer evento a qualquer ação | Líderes leigos criam automações sem TI |
| 3 | **Timeline única da pessoa** | Todas as interações em uma linha: presenças, doações, grupos, notas | Visão 360 real, não fragmentada |
| 4 | **Visão 360 do membro** | Perfil unificado com saúde, engajamento, relacionamentos, histórico | Decisões informadas, não intuição |
| 5 | **Painel pastoral com sinais** | Health score, alertas de desengajamento, casos priorizados | Intervenção proativa, não reativa |
| 6 | **Gestão preditiva de voluntariado** | IA prevê faltas, sugere substitutos, balanceia carga | Redução de 30% em faltas não cobertas |
| 7 | **Recomendação de próximos passos** | "Next Best Action" para cada membro e líder | Engajamento contínuo e guiado |
| 8 | **Busca global inteligente** | Busca unificada com priorização contextual, fuzzy matching | Encontra qualquer dado em 1 clique |
| 9 | **Permissões por contexto** | RBAC + ABAC: acesso por role E escopo (campus, ministério, grupo) | Governança real para igrejas grandes |
| 10 | **Formulários e workflows flexíveis** | Campos customizáveis, lógica condicional, workflows visuais | Adapta à cultura da igreja, não o contrário |
| 11 | **Relatórios realmente acionáveis** | Cada gráfico com CTA: "Enviar mensagem", "Criar tarefa" | Insight → ação em 1 clique |
| 12 | **Experiência omnichannel** | Web, app mobile, kiosque, e-mail, SMS, push — mesmo ecossistema | Membro acessa como quiser, dados unificados |
| 13 | **Central de tarefas inteligente** | Tarefas priorizadas por urgência, impacto e SLA | Nada cai no esquecimento |
| 14 | **Pipeline de relacionamento** | Funil visual visitante→membro→líder com métricas de conversão | Crescimento mensurável e gerenciável |
| 15 | **Onboarding em 15 minutos** | Wizard + templates + import CSV = igreja operacional | Time-to-value 10x menor que PC |

---

# F. PERSONAS E JORNADAS

## 1. Pastor Principal

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Visão geral da igreja, cuidado pastoral, decisões estratégicas |
| **Dores** | Sem visão clara de saúde da igreja, sobrecarga operacional |
| **Mais usa** | Dashboard executivo, painel pastoral, follow-up, sermões |
| **Riscos** | Tomar decisões sem dados, negligenciar membros em crise |
| **Jornada ideal** | Login → Dashboard vê alertas → Revisa casos prioritários → Aprova sugestões de IA → Agenda visitas |

## 2. Líder de Ministério

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Gerenciar equipe, escalas, atividades do ministério |
| **Dores** | Conflitos de agenda, voluntários faltando, comunicação difícil |
| **Mais usa** | Escalas, perfil de voluntários, comunicação do ministério |
| **Riscos** | Sobrecarga de poucos voluntários, escalas furadas |
| **Jornada ideal** | Login → Vê escala do mês → IA sugere ajustes → Publica → Notifica equipe → Acompanha confirmações |

## 3. Coordenador de Voluntários

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Todas as escalas preenchidas, voluntários engajados |
| **Dores** | Faltas de última hora, dificuldade de recrutar, burnout |
| **Mais usa** | Escalas, voluntários, comunicação, relatórios de absenteísmo |
| **Riscos** | Voluntários sobrecarregados abandonando |
| **Jornada ideal** | Dashboard de escalas → Vê vagas abertas → IA sugere alocação → Revisa → Publica → Alertas de confirmação |

## 4. Secretaria / Administrativo

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Dados atualizados, processos fluindo, igreja organizada |
| **Dores** | Dados desatualizados, processos manuais, informações perdidas |
| **Mais usa** | People CRM, eventos, comunicação, workflows |
| **Riscos** | Erros de cadastro, follow-ups esquecidos |
| **Jordada ideal** | Login → Tarefas do dia → Processa cadastros novos → Atualiza dados → Executa workflows pendentes |

## 5. Líder de Célula / Grupo

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Grupo saudável, membros crescendo, reuniões produtivas |
| **Dores** | Grupo esvaziando, sem material, sem suporte |
| **Mais usa** | Perfil do grupo, registro de reuniões, membros, materiais |
| **Riscos** | Grupo morrendo sem ninguém perceber |
| **Jornada ideal** | App → Vê próximo encontro → Registra presença → Adiciona notas → Vê health score → Recebe sugestão de conteúdo |

## 6. Membro Comum

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Participar da vida da igreja, servir, conectar-se |
| **Dores** | Não sabe o que está acontecendo, se sente desconectado |
| **Mais usa** | App (escalas, grupos, eventos, doações, sermões) |
| **Riscos** | Desengajamento silencioso |
| **Jornada ideal** | App → Home com resumo semanal → Confirma escala → Vê próximo grupo → Faz doação → Lê sermão |

## 7. Visitante

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Conhecer a igreja, sentir-se acolhido, decidir se fica |
| **Dores** | Ignorado após primeira visita, sem informação |
| **Mais usa** | Página pública, formulário de cadastro, app (limitado) |
| **Riscos** | Ir embora e nunca voltar (80% dos casos sem follow-up) |
| **Jornada ideal** | Formulário → Recebe boas-vindas → Recebe convite personalizado → Visita novamente → É conectado a grupo |

## 8. Tesouraria / Financeiro

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Transparência, reconciliação, relatórios precisos |
| **Dores** | Doações não rastreáveis, prestação manual, erros |
| **Mais usa** | Módulo financeiro, relatórios, reconciliação |
| **Riscos** | Falhas de prestação, dados sensíveis expostos |
| **Jornada ideal** | Login → Vê reconcile pendente → Confere transações → Gera relatório → Envia ao contador |

## 9. Time de Mídia / Louvor

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Escalas cobertas, ensaios planejados, conteúdo pronto |
| **Dores** | Última hora, sem ensaio, conflito de horários |
| **Mais usa** | Escalas, plano de culto, arquivos (partituras, slides) |
| **Riscos** | Culto sem equipe de mídia/louvor preparada |
| **Jornada ideal** | App → Vê próximos cultos → Baixa material → Confirma presença → Recebe lembretes |

## 10. Equipe Infantil

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Segurança das crianças, check-in organizado, pais informados |
| **Dores** | Pais não autorizados, alergias desconhecidas, lotação |
| **Mais usa** | Check-in de crianças, alertas de segurança, escalas |
| **Riscos** | Segurança comprometida, incidentes |
| **Jornada ideal** | Kiosque → Pais fazem check-in → Vê alertas de segurança → Acompanha ocupação de salas → Check-out com QR |

## 11. Super Admin (EcclesiaOS)

| Dimensão | Detalhe |
|----------|---------|
| **Objetivos** | Plataforma estável, tenants saudáveis, adoção crescente |
| **Dores** | Suporte reativo, churches sem onboarding completo |
| **Mais usa** | Admin multi-tenant, analytics, feature flags, logs |
| **Riscos** | Churn de clientes, problemas de segurança |
| **Jornada ideal** | Dashboard SaaS → Vê tenants com baixa adoção → Intervém com onboarding → Monitora métricas globais |

---

# G. MAPA DE TELAS E NAVEGAÇÃO

## Arquitetura de Informação

```
┌─────────────────────────────────────────────────────────────┐
│  ECCLESIA OS                                                │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  TOP BAR                                                ││
│  │  [Logo] [Busca Global 🔍] [Notificações 🔔] [Perfil 👤] ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌────────────┬────────────────────────────────────────────┐│
│  │ SIDEBAR    │  MAIN CONTENT AREA                        ││
│  │            │                                            ││
│  │ 📊 Dash    │  ┌──────────────────────────────────────┐ ││
│  │ 👥 Pessoas │  │                                      │ ││
│  │ ⛪ Cultos  │  │  Conteúdo dinâmico da rota selecionada│ ││
│  │ 🙋 Volunt. │  │  com breadcrumbs e ações contextuais  ││
│  │ 👥 Grupos  │  │                                      │ ││
│  │ 📅 Eventos │  │                                      │ ││
│  │ ✅ Check-in│  │                                      │ ││
│  │ 💰 Doações │  │                                      │ ││
│  │ 📢 Comuni. │  │                                      │ ││
│  │ 📚 Conteúdo│  │                                      │ ││
│  │ 🫂 Pastoreio│ │                                      │ ││
│  │ ⚙️ Config  │  │                                      │ ││
│  │            │  └──────────────────────────────────────┘ ││
│  └────────────┴────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## Menu Lateral (Sidebar)

| Item | Ícone | Visibilidade | Sub-itens |
|------|-------|-------------|-----------|
| Dashboard | 📊 | Todos | — |
| Pessoas | 👥 | Todos | Todas, Households, Tags, Importar |
| Cultos | ⛪ | Líderes+ | Calendário, Planos, Séries, Templates |
| Voluntários | 🙋 | Líderes+ | Escalas, Voluntários, Funções, Trocas |
| Grupos | 👥 | Todos | Todos os Grupos, Meu Grupo, Mapa |
| Eventos | 📅 | Todos | Calendário, Inscrições, Check-ins |
| Check-in | ✅ | Equipe | Dashboard, Crianças, Salas, Kiosque |
| Doações | 💰 | Tesouraria+ | Transações, Doadores, Fundos, Campanhas |
| Comunicação | 📢 | Líderes+ | Campanhas, Templates, Journeys |
| Conteúdo | 📚 | Todos | Sermões, Arquivos, Categorias |
| Pastoreio | 🫂 | Pastores | Casos, Visitantes, Tarefas, Notas |
| Configurações | ⚙️ | Admin | Igreja, Permissões, Campos, Workflows |

## Dashboard Inicial por Perfil

### Pastor Principal
```
┌──────────────────────────────────────────────────┐
│ Bom dia, Pr. João! 👋                            │
│ ──────────────────────────────────────────────── │
│ ⚠️ 3 alertas require atenção                     │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│ │ Visitantes│ │ Grupos   │ │ Doações  │          │
│ │    12    │ │ Saúde    │ │  R$ 45K  │          │
│ │  ↑ 8%    │ │  ⚠️ 72   │ │  ↑ 12%   │          │
│ └──────────┘ └──────────┘ └──────────┘          │
│ ──────────────────────────────────────────────── │
│ 🔴 Ações Prioritárias                            │
│ • 3 visitantes sem follow-up (> 7 dias)          │
│ • Grupo "Jovens Zona Sul" sem reunião há 45 dias │
│ • Maria Silva solicitou aconselhamento           │
│ ──────────────────────────────────────────────── │
│ 📈 Tendências                                    │
│ [Gráfico: Presença semanal últimos 12 semanas]   │
│ [Gráfico: Novos membros por mês]                 │
│ ──────────────────────────────────────────────── │
│ 🤖 Sugestões da IA                               │
│ • Considere contatar Carlos (sem presença 30d)   │
│ • Campus Norte precisa 2 voluntários no louvor   │
└──────────────────────────────────────────────────┘
```

### Líder de Ministério
```
┌──────────────────────────────────────────────────┐
│ Olá, Ana! Ministério de Louvor 🎵                │
│ ──────────────────────────────────────────────── │
│ Próximos cultos: 4 esta semana                   │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│ │ Escala   │ │ Confirma-│ │ Vagas    │          │
│ │  completa│ │ ções     │ │ abertas  │          │
│ │   85%    │ │  ⚠️ 78%  │ │    3     │          │
│ └──────────┘ └──────────┘ └──────────┘          │
│ ──────────────────────────────────────────────── │
│ ⏰ Pendências                                    │
│ • 3 voluntários não confirmaram escala domingo   │
│ • Marcos pediu troca (sábado → próximo mês)       │
│ ──────────────────────────────────────────────── │
│ 📋 Próximos Eventos do Ministério                │
│ • Ensaio geral — Quinta 19h                      │
│ • Culto especial Natal — 24/12                   │
└──────────────────────────────────────────────────┘
```

### Membro (App)
```
┌──────────────────────────────┐
│ 📱 Sua Semana                │
│ ──────────────────────────── │
│ 🔔 Domingo — Culto 18h       │
│    Você: ✅ Confirmado        │
│    Escala: 🎵 Louvor         │
│ ──────────────────────────── │
│ 📅 Terça — Célula 19h30      │
│    Grupo: Jovens Luz          │
│    Local: Casa da Ana         │
│ ──────────────────────────── │
│ 💡 Sugestão                  │
│ "Que tal participar do       │
│  retiro de jovens em Maio?"  │
│ [Saiba mais]                 │
│ ──────────────────────────── │
│ 📖 Versículo da Semana       │
│ "Confia no Senhor de todo..." │
└──────────────────────────────┘
```

## Busca Global

```
┌─────────────────────────────────────────┐
│ 🔍 Buscar no EcclesiaOS...              │
│ ─────────────────────────────────────── │
│ Resultados para "maria silva":          │
│                                         │
│ 👤 PESSOAS                              │
│ • Maria Silva — Membro, Campus Norte    │
│   Último culto: 2 dias atrás            │
│ • Maria Silva Santos — Visitante        │
│   Primeira visita: 15/03                │
│                                         │
│ 👥 GRUPOS                               │
│ • Grupo Maria de Betânia (12 membros)   │
│                                         │
│ 📅 EVENTOS                              │
│ • Retiro Maria e Marta — Inscrições     │
│                                         │
│ 📚 CONTEÚDO                             │
│ • Sermão: "Maria escolheu a boa parte"  │
│   Pr. João — 12/01/2026                 │
│                                         │
│ 💰 DOAÇÕES (só admin)                   │
│ • 3 transações de Maria Silva           │
└─────────────────────────────────────────┘
```

**Regras da Busca:**
- Fuzzy matching (tolera erros de digitação)
- Priorização contextual (resultados do campus/ministério do usuário primeiro)
- Resultados agrupados por tipo
- Filtros rápidos por módulo
- Permissões respeitadas (só vê o que tem acesso)
- Atalho: `Ctrl+K` / `Cmd+K`

## Central de Notificações

```
┌─────────────────────────────────────────┐
│ 🔔 Notificações                         │
│ ─────────────────────────────────────── │
│ [Todas] [Menções] [Escalas] [Alertas]   │
│ ─────────────────────────────────────── │
│ 🔴 3 não lidas                          │
│                                         │
│ 🙋 Pedro confirmou troca de escala      │
│    Domingo 18h — Louvor                │
│    Há 5 minutos         [Aprovar] [Ver] │
│ ─────────────────────────────────────── │
│ ⚠️  Grupo Jovens Luz sem reunião há 30d │
│    Health Score: 38/100                 │
│    Há 1 hora            [Contatar líder]│
│ ─────────────────────────────────────── │
│ 👤 Novo visitante: Carlos Mendes        │
│    Preencheu formulário no site         │
│    Há 2 horas           [Ver perfil]    │
│ ─────────────────────────────────────── │
│ 💰 Doação recorrente processada          │
│    R$ 150,00 — Fundo Missões            │
│    Há 3 horas           [Ver extrato]   │
│ ─────────────────────────────────────── │
│ [Ver todas as notificações →]           │
│ [Configurar preferências →]             │
└─────────────────────────────────────────┘
```

## Ações Rápidas

Acessível via botão `+` flutuante ou `Ctrl+N`:

```
┌────────────────────────────────────┐
│ ⚡ Ação Rápida                     │
│ ────────────────────────────────── │
│ [➕] Nova pessoa                   │
│ [📅] Novo culto                    │
│ [🙋] Adicionar à escala            │
│ [👥] Criar grupo                   │
│ [📢] Enviar mensagem               │
│ [💰] Registrar doação              │
│ [✅] Registrar presença            │
│ [📝] Criar tarefa                  │
│ [🔍] Buscar                        │
└────────────────────────────────────┘
```

## Design System Conceitual

### Tokens
```css
/* Cores */
--color-primary: #4F46E5     /* Indigo — confiança, espiritualidade */
--color-secondary: #7C3AED   /* Violeta — sabedoria */
--color-accent: #F59E0B      /* Amber — calor, acolhimento */
--color-success: #10B981     /* Emerald */
--color-warning: #F59E0B     /* Amber */
--color-danger: #EF4444      /* Red */
--color-info: #3B82F6        /* Blue */

/* Tipografia */
--font-sans: 'Inter', system-ui, sans-serif
--font-mono: 'JetBrains Mono', monospace

/* Espaçamento */
--space-1: 4px, --space-2: 8px, --space-3: 12px
--space-4: 16px, --space-6: 24px, --space-8: 32px

/* Bordas */
--radius-sm: 6px, --radius-md: 10px, --radius-lg: 16px

/* Sombras */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 4px 6px rgba(0,0,0,0.07)
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1)
```

### Componentes Principais
- **Button:** Variantes (primary, secondary, ghost, danger) + tamanhos (sm, md, lg)
- **Card:** Container com sombra sutil, header + body + footer
- **Table:** Ordenável, filtrável, paginada, ações inline
- **Modal:** Overlay com foco, esc fecha, trap de focus
- **Drawer:** Slide-over para detalhes sem sair do contexto
- **Badge:** Tags coloridas com status
- **Avatar:** Foto ou iniciais, tamanhos variados
- **Empty State:** Ilustração + texto + CTA quando sem dados
- **Skeleton:** Loading states para perceived performance
- **Toast:** Feedback de ações (sucesso, erro, alerta)

### Princípios de UX
1. **Consistência:** Mesmo componente, mesmo comportamento em todo o sistema
2. **Hierarquia visual:** O mais importante é o mais proeminente
3. **Feedback imediato:** Toda ação tem confirmação visual
4. **Prevenção de erro:** Confirmação antes de destrutivo, validação antes de submit
5. **Acessibilidade:** WCAG 2.1 AA mínimo, keyboard navigation, screen reader

---

# H. MODELAGEM DE DADOS

## Modelo Conceitual — Relações Principais

```
Organization (tenant)
    ├── Campus
    ├── Ministry ────────┐
    ├── Household        │
    ├── Person ──────────┼──┬──┬──┬──────┬──────┬────────┐
    │   ├── Tag          │  │  │  │      │      │        │
    │   ├── GroupMember──┘  │  │  │      │      │        │
    │   ├── Attendance      │  │  │      │      │        │
    │   ├── Donation        │  │  │      │      │        │
    │   ├── Schedule        │  │  │      │      │        │
    │   ├── Note            │  │  │      │      │        │
    │   └── FollowUpCase    │  │  │      │      │        │
    ├── Group ──────────────┘  │  │      │      │        │
    │   ├── GroupMember ───────┘  │      │      │        │
    │   └── GroupMeeting          │      │      │        │
    ├── Event                     │      │      │        │
    │   └── Registration ─────────┘      │      │        │
    ├── ServicePlan                      │      │        │
    │   ├── ServiceItem                  │      │        │
    │   └── Schedule ────────────────────┘      │        │
    ├── Sermon ─────────────────────────────────┘        │
    │   └── SermonSeries                                 │
    ├── Donation                                         │
    │   ├── Fund                                         │
    │   └── Campaign                                     │
    ├── Communication                                    │
    ├── Workflow                                         │
    │   └── WorkflowExecution                            │
    ├── Task                                             │
    ├── FileAsset                                        │
    ├── Form                                             │
    ├── Role ─── Permission                              │
    └── User ─── UserRole ─── Role
```

## Entidades Detalhadas

### Organization (Tenant)
```
Organization {
  id: UUID (PK), name: VARCHAR(255), slug: VARCHAR(100) UNIQUE
  denomination: VARCHAR(100), email: VARCHAR(255), phone: VARCHAR(50)
  address: TEXT, logo_url: VARCHAR(500)
  plan: ENUM('free','basic','pro','enterprise')
  settings: JSONB, timezone: VARCHAR(50), locale: VARCHAR(10)
  created_at, updated_at, deleted_at: TIMESTAMP
}
Notas: Isolamento total por org_id. Row-Level Security no PostgreSQL.
```

### Campus
```
Campus {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(255), code: VARCHAR(20)
  address: TEXT, capacity: INT
  service_times: JSONB /* [{day:'domingo',time:'18:00'}] */
  is_active: BOOLEAN, created_at, updated_at, deleted_at
}
```

### Person
```
Person {
  id: UUID (PK), org_id: UUID (FK), campus_id: UUID (FK, nullable)
  household_id: UUID (FK, nullable)
  first_name, last_name: VARCHAR(255)
  email: VARCHAR(255, nullable), phone: VARCHAR(50, nullable)
  address: JSONB (nullable)
  date_of_birth: DATE (nullable)
  gender: ENUM('male','female','other','prefer_not') (nullable)
  marital_status: ENUM('single','married','divorced','widowed') (nullable)
  baptism_date: DATE (nullable), membership_date: DATE (nullable)
  status: ENUM('visitor','attender','member','leader','inactive','archived')
  type: ENUM('person','child')
  avatar_url: VARCHAR(500, nullable)
  health_score: INT DEFAULT 50 /* 0-100 */
  last_active: TIMESTAMP (nullable)
  custom_fields: JSONB (nullable)
  consent_given_at: TIMESTAMP (nullable), consent_version: VARCHAR(10)
  created_by: UUID (FK), updated_by: UUID (FK, nullable)
  created_at, updated_at, deleted_at: TIMESTAMP
}
Índices: (org_id, email) UNIQUE WHERE deleted_at IS NULL
         (org_id, phone), (org_id, status), (org_id, campus_id)
         GIN(custom_fields)
Notas: Soft delete obrigatório. Deduplicação por nome+telefone+email.
```

### Household
```
Household {
  id: UUID (PK), org_id: UUID (FK)
  name: VARCHAR(255), address: JSONB (nullable)
  primary_contact_id: UUID (FK→Person, nullable)
  created_at, updated_at
}
```

### Tag / PersonTag
```
Tag {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(100)
  color: VARCHAR(7), description: TEXT (nullable)
  is_system: BOOLEAN DEFAULT false
}
PersonTag {
  id: UUID (PK), person_id: UUID (FK→Person, CASCADE), tag_id: UUID (FK→Tag)
}
Índice: (person_id, tag_id) UNIQUE
```

### Ministry
```
Ministry {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(255)
  description: TEXT (nullable), leader_id: UUID (FK→Person, nullable)
  campus_id: UUID (FK→Campus, nullable)
  is_active: BOOLEAN, created_at, updated_at
}
```

### Group / GroupMember / GroupMeeting
```
Group {
  id: UUID (PK), org_id: UUID (FK), ministry_id: UUID (FK, nullable)
  campus_id: UUID (FK, nullable)
  leader_id: UUID (FK→Person), co_leader_id: UUID (FK→Person, nullable)
  name: VARCHAR(255), description: TEXT (nullable)
  type: ENUM('cell','class','ministry','committee','other')
  visibility: ENUM('public','private','invite_only')
  capacity: INT (nullable)
  meeting_day: ENUM (nullable), meeting_time: TIME (nullable)
  meeting_address: JSONB (nullable)
  health_score: INT DEFAULT 50
  status: ENUM('active','paused','archived')
  tags: JSONB (nullable), curriculum: VARCHAR(255) (nullable)
  created_at, updated_at, deleted_at
}
GroupMember {
  id: UUID (PK), group_id: UUID (FK→Group, CASCADE)
  person_id: UUID (FK→Person, CASCADE)
  role: ENUM('leader','co_leader','member','guest')
  joined_at: TIMESTAMP, left_at: TIMESTAMP (nullable)
}
Índice: (group_id, person_id) UNIQUE
GroupMeeting {
  id: UUID (PK), group_id: UUID (FK→Group)
  date: DATE, location: JSONB (nullable), notes: TEXT (nullable)
  topic: VARCHAR(500) (nullable), recorded_by: UUID (FK→Person)
  created_at
}
```

### Event / Registration
```
Event {
  id: UUID (PK), org_id: UUID (FK), campus_id: UUID (FK, nullable)
  ministry_id: UUID (FK, nullable)
  name: VARCHAR(255), description: TEXT
  type: ENUM('conference','retreat','baptism','workshop','social','other')
  start_date: TIMESTAMP, end_date: TIMESTAMP, location: JSONB
  capacity: INT (nullable), price: DECIMAL(10,2) DEFAULT 0
  registration_start/end: TIMESTAMP (nullable)
  form_schema: JSONB (nullable)
  is_published: BOOLEAN, status: ENUM('draft','published','ongoing','completed','cancelled')
  created_by: UUID (FK→User), created_at, updated_at
}
Registration {
  id: UUID (PK), event_id: UUID (FK→Event), person_id: UUID (FK→Person)
  status: ENUM('pending','confirmed','waitlisted','cancelled','attended')
  payment_status: ENUM('not_required','pending','paid','refunded')
  payment_amount: DECIMAL(10,2), form_data: JSONB (nullable)
  registered_at, confirmed_at, cancelled_at, cancelled_by: UUID (nullable)
}
Índice: (event_id, person_id) UNIQUE WHERE status NOT IN ('cancelled')
```

### ServicePlan / ServiceItem
```
ServicePlan {
  id: UUID (PK), org_id: UUID (FK), campus_id: UUID (FK)
  template_id: UUID (FK, nullable), series_id: UUID (FK, nullable)
  name: VARCHAR(255), date: TIMESTAMP, end_time: TIMESTAMP (nullable)
  location: VARCHAR(255, nullable)
  status: ENUM('draft','scheduled','published','completed','cancelled')
  notes: TEXT (nullable), estimated_duration: INT (nullable)
  created_by: UUID (FK→User), published_at: TIMESTAMP (nullable)
  created_at, updated_at
}
ServiceItem {
  id: UUID (PK), service_plan_id: UUID (FK→ServicePlan, CASCADE)
  type: ENUM('worship_song','prayer','sermon','offering','announcement','other')
  title: VARCHAR(500), description: TEXT (nullable)
  duration_minutes: INT (nullable), person_id: UUID (FK→Person, nullable)
  sort_order: INT, attachments: JSONB (nullable), notes: TEXT (nullable)
}
```

### Sermon / SermonSeries
```
Sermon {
  id: UUID (PK), service_plan_id: UUID (FK, nullable)
  series_id: UUID (FK→SermonSeries, nullable)
  preacher_id: UUID (FK→Person)
  title: VARCHAR(500), topic: VARCHAR(255)
  scripture_references: JSONB (nullable)
  summary: TEXT (nullable), transcript: TEXT (nullable)
  audio_url, video_url, slides_url: VARCHAR(500, nullable)
  preached_at: TIMESTAMP, created_at
}
SermonSeries {
  id: UUID (PK), org_id: UUID (FK), title: VARCHAR(500)
  description: TEXT (nullable), start_date: DATE, end_date: DATE (nullable)
  total_sermons: INT, created_at
}
```

### VolunteerRole / Team / Schedule
```
VolunteerRole {
  id: UUID (PK), org_id: UUID (FK), ministry_id: UUID (FK, nullable)
  name: VARCHAR(255), description: TEXT (nullable)
  min_people: INT DEFAULT 1, max_people: INT (nullable)
  requires_training: BOOLEAN, training_requirements: JSONB (nullable)
  is_active: BOOLEAN
}
Team {
  id: UUID (PK), org_id: UUID (FK), ministry_id: UUID (FK→Ministry)
  name: VARCHAR(255), description: TEXT (nullable), leader_id: UUID (FK→Person)
}
Schedule {
  id: UUID (PK), service_plan_id: UUID (FK→ServicePlan)
  team_id: UUID (FK→Team), role_id: UUID (FK→VolunteerRole)
  person_id: UUID (FK→Person)
  status: ENUM('assigned','confirmed','declined','completed','no_show')
  confirmed_at: TIMESTAMP (nullable), notes: TEXT (nullable)
}
Availability {
  id: UUID (PK), person_id: UUID (FK→Person), date: DATE
  is_available: BOOLEAN, reason: VARCHAR(500, nullable), created_at
}
```

### Donation / Fund / Campaign
```
Donation {
  id: UUID (PK), org_id: UUID (FK), person_id: UUID (FK→Person, nullable)
  fund_id: UUID (FK→Fund), campaign_id: UUID (FK→Campaign, nullable)
  amount: DECIMAL(10,2), currency: VARCHAR(3) DEFAULT 'BRL'
  payment_method: ENUM('pix','credit_card','debit_card','boleto','cash','transfer')
  payment_gateway: VARCHAR(50, nullable), gateway_transaction_id: VARCHAR(255, nullable)
  is_recurring: BOOLEAN, recurring_schedule_id: UUID (nullable)
  is_anonymous: BOOLEAN, status: ENUM('pending','completed','failed','refunded')
  received_at: TIMESTAMP, receipt_url: VARCHAR(500, nullable), notes: TEXT (nullable)
  created_at
}
Fund { id, org_id, name: VARCHAR(255), description: TEXT, is_active, sort_order }
Campaign {
  id, org_id, fund_id: UUID (FK→Fund)
  name: VARCHAR(255), description: TEXT, goal_amount: DECIMAL(10,2)
  start_date: DATE, end_date: DATE (nullable)
  status: ENUM('draft','active','completed','cancelled'), created_at
}
```

### Communication / Workflow / Task
```
Communication {
  id: UUID (PK), org_id: UUID (FK)
  type: ENUM('email','sms','push','internal')
  subject: VARCHAR(500, nullable), body: TEXT
  sender_id: UUID (FK→User), segment_filter: JSONB (nullable)
  status: ENUM('draft','scheduled','sending','sent','failed')
  scheduled_at, sent_at: TIMESTAMP (nullable)
  stats: JSONB (nullable), created_at
}
Workflow {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(255), description: TEXT (nullable)
  trigger_event: VARCHAR(100), definition: JSONB
  is_active: BOOLEAN, created_by: UUID (FK→User), created_at, updated_at
}
WorkflowExecution {
  id: UUID (PK), workflow_id: UUID (FK→Workflow)
  trigger_event_name: VARCHAR(100), trigger_payload: JSONB
  status: ENUM('pending','running','completed','failed','cancelled')
  started_at, completed_at: TIMESTAMP (nullable)
  error_message: TEXT (nullable), steps_log: JSONB
}
Task {
  id: UUID (PK), org_id: UUID (FK), person_id: UUID (FK→Person, nullable)
  assigned_to: UUID (FK→User), created_by: UUID (FK→User)
  title: VARCHAR(500), description: TEXT (nullable)
  type: ENUM('follow_up','call','visit','email','general')
  priority: ENUM('low','medium','high','urgent')
  status: ENUM('pending','in_progress','completed','cancelled')
  due_date: TIMESTAMP (nullable), completed_at: TIMESTAMP (nullable)
  related_entity_type: VARCHAR(50, nullable), related_entity_id: UUID (nullable)
  created_at, updated_at
}
```

### Note / Attendance / ChildCheckIn
```
Note {
  id: UUID (PK), org_id: UUID (FK), person_id: UUID (FK→Person)
  author_id: UUID (FK→User)
  type: ENUM('pastoral','general','counseling','visit')
  title: VARCHAR(500, nullable), content: TEXT
  is_private: BOOLEAN, is_sensitive: BOOLEAN, encrypted: BOOLEAN
  tags: JSONB (nullable), created_at, updated_at
}
Nota: Conteúdo sensível com criptografia adicional
Attendance {
  id: UUID (PK), org_id: UUID (FK), person_id: UUID (FK→Person)
  source_type: ENUM('service','event','group_meeting','manual')
  source_id: UUID (nullable), date: TIMESTAMP
  method: ENUM('checkin','geofence','manual','kiosk')
  created_by: UUID (FK→User, nullable), created_at
}
ChildCheckIn {
  id: UUID (PK), org_id: UUID (FK)
  child_id: UUID (FK→Person), parent_id: UUID (FK→Person)
  campus_id: UUID (FK→Campus), room_id: UUID (nullable)
  check_in_at: TIMESTAMP, check_out_at: TIMESTAMP (nullable)
  checkout_person_id: UUID (FK→Person, nullable)
  label_url: VARCHAR(500, nullable), safety_notes: TEXT (nullable)
  created_at
}
```

### Form / FileAsset / Role / Permission / UserRole
```
Form {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(255)
  schema: JSONB, context: VARCHAR(50), is_active: BOOLEAN, created_at
}
FileAsset {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(255)
  file_type: VARCHAR(100), mime_type: VARCHAR(100), size_bytes: INT
  storage_url: VARCHAR(500), thumbnail_url: VARCHAR(500, nullable)
  category: ENUM('sermon','document','image','video','audio','other')
  tags: JSONB (nullable), uploaded_by: UUID (FK→User), created_at
}
Role {
  id: UUID (PK), org_id: UUID (FK), name: VARCHAR(100), description: TEXT (nullable)
  is_system: BOOLEAN, scope_type: ENUM('org','campus','ministry','group'), created_at
}
Permission {
  id: UUID (PK), role_id: UUID (FK→Role, CASCADE)
  resource: VARCHAR(100), action: VARCHAR(50), scope: JSONB
}
UserRole {
  id: UUID (PK), user_id: UUID (FK→User), role_id: UUID (FK→Role)
  scope_id: UUID (nullable), granted_by: UUID (FK→User)
  granted_at: TIMESTAMP, expires_at: TIMESTAMP (nullable)
}
Índice: (user_id, role_id, scope_id) UNIQUE
```

### AuditLog
```
AuditLog {
  id: UUID (PK), org_id: UUID (FK), user_id: UUID (FK→User, nullable)
  action: VARCHAR(100), entity_type: VARCHAR(50), entity_id: UUID
  old_values: JSONB (nullable), new_values: JSONB (nullable)
  ip_address: VARCHAR(45, nullable), user_agent: TEXT (nullable)
  impersonated_by: UUID (nullable), created_at: TIMESTAMP
}
Índices: (org_id, entity_type, entity_id), (org_id, user_id, created_at)
Notas: IMUTÁVEL — apenas INSERT. Retenção mín. 1 ano.
```

### AIInsight / FollowUpCase / User
```
AIInsight {
  id: UUID (PK), org_id: UUID (FK)
  type: VARCHAR(100), entity_type: VARCHAR(50), entity_id: UUID
  score: DECIMAL(3,2) (nullable), payload: JSONB, explanation: TEXT (nullable)
  status: ENUM('pending','accepted','rejected','dismissed')
  acted_on_by: UUID (FK→User, nullable), acted_on_at: TIMESTAMP (nullable)
  created_at, expires_at: TIMESTAMP (nullable)
}
FollowUpCase {
  id: UUID (PK), org_id: UUID (FK), person_id: UUID (FK→Person)
  type: ENUM('visitor','new_member','crisis','counseling','general')
  status: ENUM('open','in_progress','resolved','closed')
  priority: ENUM('low','medium','high','urgent')
  assigned_to: UUID (FK→User), opened_by: UUID (FK→User)
  opened_at: TIMESTAMP, resolved_at: TIMESTAMP (nullable)
  sla_deadline: TIMESTAMP (nullable), notes_count: INT DEFAULT 0
  created_at, updated_at
}
User {
  id: UUID (PK), person_id: UUID (FK→Person) UNIQUE
  email: VARCHAR(255) UNIQUE, password_hash: VARCHAR(255)
  mfa_secret: VARCHAR(100, nullable), mfa_enabled: BOOLEAN DEFAULT false
  is_active: BOOLEAN DEFAULT true, last_login: TIMESTAMP (nullable)
  failed_login_attempts: INT DEFAULT 0, locked_until: TIMESTAMP (nullable)
  created_at, updated_at
}
```

## Decisões de Modelagem

| Decisão | Abordagem | Justificativa |
|---------|-----------|--------------|
| Multi-tenant | `org_id` em toda tabela + RLS | Isolamento forte, query simples |
| Soft delete | `deleted_at` TIMESTAMP | Recuperação de dados, auditoria |
| Campos customizáveis | JSONB + schema validation | Flexibilidade sem ALTER TABLE |
| Auditoria | `AuditLog` imutável | Compliance, rastreabilidade |
| Health Score | INT 0-100, recalculado | Simples, indexável, trendable |
| Eventos do sistema | Tabela de eventos + payload JSONB | Event-driven, replay possível |
| Criptografia | Campo `encrypted` + AES-256 | Proteção extra para dados sensíveis |
| Índices | GIN para JSONB, compostos para filtros | Performance em queries comuns |

---

# I. ARQUITETURA TÉCNICA

## Decisão: Monólito Modular (com caminho para microsserviços)

### Por que Monólito Modular?

| Critério | Monólito Modular | Microsserviços |
|----------|-----------------|----------------|
| Complexidade inicial | Baixa | Alta |
| Deploy | Simples (1 artefato) | Complexo (N artefatos) |
| Testes | Mais fáceis | Distribuídos difíceis |
| Escala horizontal | Possível | Nativo |
| Time pequeno (3-8 devs) | Ideal | Overkill |
| Evolução futura | Refatorar para MS quando necessário | Já começa complexo |
| Debugging | Trivial | Requer tracing distribuído |
| Time-to-market | Rápido | Lento |

**Estratégia:** Começar com monólito modular bem organizado. Quando um módulo tiver carga independente significativa (ex.: IA com GPU, comunicação com fila dedicada), extrair para microsserviço. Fronteiras do monólito já definem os futuros serviços.

## Stack Tecnológica

### Frontend Web
| Tecnologia | Justificativa |
|------------|--------------|
| **Next.js 15+ (App Router)** | SSR para SEO (páginas públicas), SSG para performance, RSC para UX fluida |
| **React 19+** | Ecossistema maduro, component library rico |
| **TypeScript** | Type safety, refactoring seguro |
| **Tailwind CSS + shadcn/ui** | Design system coeso, customização total, bundle pequeno |
| **TanStack Query** | Cache de servidor, invalidação automática |
| **Zustand** | State management leve (global state mínimo) |
| **React Hook Form + Zod** | Valoração performática, schema-based |
| **Lucide Icons** | Ícones consistentes, tree-shakeable |

### App Mobile
| Tecnologia | Justificativa |
|------------|--------------|
| **React Native + Expo** | Reaproveitamento de lógica/types com web, DX excelente |
| **Expo Router** | File-based routing, deep linking |
| **NativeWind** | Tailwind no mobile, consistência com web |
| **React Native Reanimated** | Animações performáticas 60fps |
| **Zustand** | Mesmo state management da web |
| **Expo Notifications** | Push notifications nativas |
| **Expo Location** | Geofencing para presença automática |

### Backend
| Tecnologia | Justificativa |
|------------|--------------|
| **Node.js + NestJS** | Arquitetura modular nativa, DI, decorators, TypeScript-first |
| **TypeScript** | Mesma linguagem do frontend, tipos compartilhados |
| **Prisma ORM** | Type-safe queries, migrations, DX superior |
| **Passport.js / NestJS Auth** | Flexível para OAuth, JWT, Magic Link, MFA |
| **Class Validator + Class Transformer** | Validação de DTOs robusta |

### Banco de Dados
| Tecnologia | Justificativa |
|------------|--------------|
| **PostgreSQL 16+** | Relacional maduro, JSONB, RLS, full-text search, confiável |
| **Prisma** | Migrations, type safety, seed |
| **Redis** | Cache, sessões, rate limiting, filas (BullMQ) |

### Busca
| Tecnologia | Justificativa |
|------------|--------------|
| **PostgreSQL Full-Text Search** (inicial) | Suficiente para MVP, sem infra extra |
| **Meilisearch** (fase 2) | Open-source, typo-tolerant, fácil de operar, melhor que Elastic para este caso |

### Filas / Event Bus
| Tecnologia | Justificativa |
|------------|--------------|
| **BullMQ + Redis** | Simples, confiável, retries, rate limiting, delayed jobs |
| **Eventos internos via EventEmitter** (monólito) | Comunicação entre módulos |
| **RabbitMQ** (futuro, quando extrair MS) | Upgrade path natural |

### Storage
| Tecnologia | Justificativa |
|------------|--------------|
| **S3-compatible (AWS S3 ou Cloudflare R2)** | Sermon files, avatares, documentos |
| **Cloudflare R2** (recomendado) | Sem egress fees, compatível com S3, mais barato |

### Autenticação
| Tecnologia | Justificativa |
|------------|--------------|
| **JWT + Refresh Tokens** | Stateless, escalável |
| **Magic Link (email)** | Login sem senha para membros |
| **OAuth2** (Google, Apple) | Social login opcional |
| **MFA via TOTP** | Para admins e roles sensíveis |
| **Session management em Redis** | Revogação, controle de sessões ativas |

### Observabilidade
| Tecnologia | Justificativa |
|------------|--------------|
| **OpenTelemetry** | Standard, vendor-agnostic |
| **Prometheus + Grafana** | Métricas e alertas |
| **Sentry** | Error tracking (frontend + backend) |
| **Log tailing estruturado** | Pino/Morgan com JSON |

### Infraestrutura
| Tecnologia | Justificativa |
|------------|--------------|
| **Docker + Docker Compose** | Dev e staging consistentes |
| **AWS (ECS/EKS) ou Railway/Render** | Deploy escalável |
| **Cloudflare** | CDN, DNS, WAF |
| **GitHub Actions** | CI/CD |
| **Terraform** (fase 2) | Infra as code |

## Diagrama da Arquitetura

```
┌──────────────────────────────────────────────────────────────────────┐
│                          CLIENTS                                      │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │
│  │   Web App    │  │  Mobile App  │  │  Admin Panel │               │
│  │  Next.js 15  │  │  RN + Expo   │  │  Next.js     │               │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘               │
│         │                  │                  │                       │
│         └──────────────────┼──────────────────┘                       │
│                            │                                          │
│                     HTTPS / WSS                                       │
└────────────────────────────┼─────────────────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────────────────┐
│                        API GATEWAY                                    │
│                  (NestJS + Rate Limiting)                             │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Auth Middleware                             │  │
│  │  JWT verify → RBAC check → Scope filter → RLS policy         │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                             │                                        │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                  GraphQL API (opcional)                        │  │
│  │         Para queries flexíveis do frontend                    │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                             │                                        │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    REST API                                    │  │
│  │  /api/people   /api/services   /api/groups   /api/events      │  │
│  │  /api/donations /api/communications /api/workflows            │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                             │                                        │
├─────────────────────────────┼───────────────────────────────────────┤
│                  MONÓLITO MODULAR — NESTJS                          │
│                                                                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐              │
│  │ People   │ │ Services │ │ Groups   │ │ Events   │              │
│  │ Module   │ │ Module   │ │ Module   │ │ Module   │              │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘              │
│       │             │            │             │                    │
│  ┌────┴─────┐ ┌────┴─────┐ ┌────┴─────┐ ┌────┴─────┐             │
│  │Volunteer │ │ Check-in │ │Donations │ │Communi-  │             │
│  │ Module   │ │ Module   │ │ Module   │ │cation    │             │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘             │
│       │             │            │             │                    │
│  ┌────┴─────┐ ┌────┴─────┐ ┌────┴─────┐ ┌────┴─────┐             │
│  │Workflow  │ │ Content  │ │ Pastoral │ │   AI     │             │
│  │ Module   │ │ Module   │ │ Module   │ │ Copilot  │             │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘             │
│       │             │            │             │                    │
│  ┌────┴─────────────┴────────────┴─────────────┴────┐             │
│  │              Event Bus (interno)                  │             │
│  │   EventEmitter → BullMQ Jobs → Handlers          │             │
│  └───────────────────────────────────────────────────┘             │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                      DATA LAYER                                      │
│                                                                      │
│  ┌───────────────┐  ┌─────────────┐  ┌───────────────────────────┐ │
│  │  PostgreSQL   │  │    Redis    │  │      S3 / R2 Storage      │ │
│  │               │  │             │  │                           │ │
│  │ • People      │  │ • Cache     │  │ • Avatares                │ │
│  │ • Groups      │  │ • Sessions  │  │ • Sermões (audio/video)   │ │
│  │ • Events      │  │ • BullMQ    │  │ • Documentos              │ │
│  │ • Donations   │  │ • Rate limit│  │ • Etiquetas check-in      │ │
│  │ • AuditLogs   │  │ • Pub/Sub   │  │ • Attachments             │ │
│  │               │  │             │  │                           │ │
│  │ RLS por org   │  │             │  │ CDN Cloudflare             │ │
│  │ GIN indexes   │  │             │  │                           │ │
│  └───────────────┘  └─────────────┘  └───────────────────────────┘ │
│                                                                      │
│  ┌───────────────┐  ┌─────────────┐                                │
│  │  Meilisearch  │  │   Sentry    │                                │
│  │               │  │             │                                │
│  │ • Busca fuzzy │  │ • Errors    │                                │
│  │ • Typo toler. │  │ • Performance│                               │
│  └───────────────┘  └─────────────┘                                │
│                                                                      │
│  ┌───────────────┐  ┌─────────────┐                                │
│  │  AI Service   │  │  Webhooks   │                                │
│  │               │  │             │                                │
│  │ • OpenAI API  │  │ • Outbound  │                                │
│  │ • Vector DB   │  │ • Retries   │                                │
│  │ • Embeddings  │  │ • Signature │                                │
│  └───────────────┘  └─────────────┘                                │
└─────────────────────────────────────────────────────────────────────┘
```

## Trade-offs desta Arquitetura

| Trade-off | Decisão | Risco | Mitigação |
|-----------|---------|-------|-----------|
| Monólito vs MS | Monólito modular | Pode ficar grande | Módulos bem definidos, futuro extract |
| PostgreSQL search vs Elastic | PostgreSQL + Meilisearch | Escala de busca limitada | Meilisearch escala bem para este porte |
| Redis filas vs Kafka | BullMQ | Limitação de throughput | Adequado para fase 1-2; Kafka se necessário |
| Next.js vs framework alternativo | Next.js | Vendor lock-in Vercel (opcional) | Next.js roda em qualquer Node host |
| React Native vs Flutter | React Native | Performance nativa inferior | Suficiente para este caso; Expo otim |
| NestJS vs Go/.NET | NestJS (Node) | Performance bruta menor | Não é gargalo; DX e recrutamento melhores |
| R2 vs S3 | R2 (recomendado) | Vendor menos maduro | Sem egress fees é vantagem enorme |

---

# J. IA COMO DIFERENCIAL REAL

## Arquitetura da Camada de IA

```
┌────────────────────────────────────────────────────┐
│              AI COPILOT LAYER                       │
│                                                     │
│  ┌────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │  Prompt    │  │   Model      │  │   Output   │ │
│  │ Templates  │→ │   Router     │→ │ Validator  │ │
│  │ + Context  │  │ (LLM/ML)     │  │ + Expl.    │ │
│  └────────────┘  └──────────────┘  └────────────┘ │
│         ↑               ↑                │         │
│         └───────────────┼────────────────┘         │
│                         │                          │
│  ┌──────────────────────┴───────────────────────┐ │
│  │        Feature Store + Vector DB              │ │
│  │  (dados contextualizados da igreja)           │ │
│  │  pgvector no PostgreSQL                       │ │
│  └───────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

## Casos de Uso de IA Detalhados

### 1. Sugestão de Escala
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Lista de voluntários, funções disponíveis, datas, histórico de escala, disponibilidade, conflitos |
| **Processamento** | Otimização combinatorial + ML (score de compatibilidade) |
| **Saída** | Escala sugerida com justificativas |
| **Risco** | Favoritismo percebido, ignorar nuances humanas |
| **Aprovação humana** | Obrigatória — coordenador revisa e ajusta |
| **Cuidados éticos** | Transparência: mostrar critérios usados. Override sempre disponível. |
| **Explicabilidade** | "Pedro escalado porque: (1) disponível, (2) serviu 1x no último mês, (3) mesma função" |

### 2. Match Pessoa-Grupo
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Perfil da pessoa (localização, horários, fase de vida, interesses), grupos disponíveis |
| **Processamento** | Similarity scoring (cosine similarity de embeddings) |
| **Saída** | Top 3 grupos sugeridos com score de compatibilidade |
| **Risco** | Exclusão de pessoas "difíceis de alocar" |
| **Aprovação humana** | Líder ou membro escolhe entre sugestões |
| **Cuidados éticos** | Nunca excluir — sempre sugerir. Mostrar "por que este grupo". |

### 3. Health Score Preditivo
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Frequência 12 semanas, interações, tempo desde última atividade, histórico de engajamento |
| **Processamento** | Modelo de classificação (random forest ou gradiente boosting) |
| **Saída** | Score 0-100 + tendência (subindo/estável/caindo) |
| **Risco** | Rotulação, profecia auto-realizável |
| **Aprovação humana** | Score é interno, não público. Líder age com empatia. |
| **Cuidados éticos** | Nunca usar para excluir pessoas de atividades. Apenas para cuidado. |

### 4. Follow-up Prioritário
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Lista de visitantes, novos membros, casos pastorais abertos, tempo sem contato |
| **Processamento** | Scoring de urgência baseado em regras + ML |
| **Saída** | Lista de tarefas priorizadas (urgente → normal) |
| **Risco** | Casos importantes não priorizados pelo modelo |
| **Aprovação humana** | Pastor pode reordenar manualmente |
| **Cuidados éticos** | Lista completa sempre visível, não apenas "top N" |

### 5. Geração de Comunicação
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Contexto (tipo de mensagem, público, tom desejado, informações chave) |
| **Processamento** | LLM (GPT-4o ou similar) com prompt template + few-shot examples |
| **Saída** | Draft de mensagem (e-mail, SMS, push) |
| **Risco** | Tom inadequado, alucinação, informações erradas |
| **Aprovação humana** | Obrigatória — revisar antes de enviar |
| **Cuidados éticos** | Marcado como "gerado por IA". Revisor é responsável final. |

### 6. Resumo de Sermão
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Transcrição de áudio (Whisper) ou texto do sermão |
| **Processamento** | NLP summarization (LLM) |
| **Saída** | Resumo de 3-5 parágrafos + temas chave + referências bíblicas |
| **Risco** | Perda de nuance teológica, simplificação excessiva |
| **Aprovação humana** | Pregador revisa antes de publicar |
| **Cuidados éticos** | Sempre rotulado como "resumo automático". Sermão completo disponível. |

### 7. Predição de Receita
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Histórico de doações 24 meses, sazonalidade, tendências |
| **Processamento** | Time series forecasting (Prophet ou ARIMA) |
| **Saída** | Projeção mensal com intervalo de confiança |
| **Risco** | Ansiedade financeira se projeção for baixa |
| **Aprovação humana** | Visível apenas a tesouraria e pastor executivo |
| **Cuidados éticos** | Intervalo de confiança sempre exibido. Não é garantia. |

### 8. Categorização de Pedidos de Oração
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Texto do pedido de oração |
| **Processamento** | Classificação NLP (categorias: saúde, família, financeiro, espiritual, etc.) |
| **Saída** | Categoria + prioridade estimada |
| **Risco** | Erro de classificação, pedidos sensíveis mal categorizados |
| **Aprovação humana** | Líder pode reclassificar |
| **Cuidados éticos** | Dados sensíveis anonymizados antes de enviar a LLM externo |

### 9. Insights Automáticos de Dashboard
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Métricas do período atual e histórico |
| **Processamento** | Anomaly detection + trend analysis |
| **Saída** | Alertas em linguagem natural: "Visitantes caíram 15% vs mês anterior" |
| **Risco** | Falso positivo, alarme desnecessário |
| **Aprovação humana** | Marcado como "detecção automática". Pastor valida. |
| **Cuidados éticos** | Thresholds configuráveis. Sem alarmismo. |

### 10. Chatbot Interno para Admins
| Campo | Descrição |
|-------|-----------|
| **Entrada** | Pergunta em linguagem natural do admin |
| **Processamento** | LLM + RAG (Retrieval Augmented Generation) sobre base de conhecimento |
| **Saída** | Resposta contextual com referências |
| **Risco** | Alucinação, informação incorreta |
| **Aprovação humana** | Respostas sempre com fonte citada. Disclaimer visível. |
| **Cuidados éticos** | Base de conhecimento restrita. Sem dados pessoais no prompt. |

## Princípios Éticos da IA

1. **Humano no comando:** IA sugere, humano decide
2. **Explicabilidade:** Toda recomendação é justificável
3. **Transparência:** Usuário sabe quando está interagindo com IA
4. **Privacidade:** Dados sensíveis anonymizados antes de processamento externo
5. **Opt-out:** Igreja pode desligar todas as features de IA
6. **Sem viés:** Modelos auditados para discriminação
7. **Dados isolados:** Modelos por tenant, sem cross-contaminação
8. **Auditor de IA:** Super admin pode revisar prompts e outputs

---

# K. AUTOMAÇÕES E WORKFLOWS

## Motor de Automação

### Modelo de Dados do Workflow
```json
{
  "id": "wf_123",
  "name": "Follow-up de Visitante",
  "trigger": {
    "event": "PersonCreated",
    "conditions": [
      { "field": "status", "op": "equals", "value": "visitor" }
    ]
  },
  "steps": [
    {
      "id": "step_1",
      "type": "action",
      "action": "add_tag",
      "params": { "tag_id": "tag_new_visitor" },
      "delay_minutes": 0
    },
    {
      "id": "step_2",
      "type": "action",
      "action": "create_task",
      "params": {
        "title": "Contatar novo visitante",
        "type": "follow_up",
        "priority": "high",
        "assign_to_role": "host_team_leader",
        "due_in_days": 2
      },
      "delay_minutes": 0
    },
    {
      "id": "step_3",
      "type": "action",
      "action": "send_communication",
      "params": {
        "channel": "email",
        "template_id": "welcome_visitor_email"
      },
      "delay_minutes": 60
    },
    {
      "id": "step_4",
      "type": "condition",
      "condition": {
        "field": "attendance_recorded",
        "op": "within_days",
        "value": 7
      },
      "if_true": "step_5",
      "if_false": "step_6"
    },
    {
      "id": "step_5",
      "type": "action",
      "action": "send_communication",
      "params": {
        "channel": "email",
        "template_id": "thanks_for_visiting"
      },
      "delay_minutes": 0
    },
    {
      "id": "step_6",
      "type": "action",
      "action": "escalate",
      "params": {
        "notify_role": "pastoral_team",
        "message": "Visitante não retornou após 7 dias"
      },
      "delay_minutes": 10080
    }
  ]
}
```

## Workflows Predefinidos

| Workflow | Trigger | Condições | Ações | Delay |
|----------|---------|-----------|-------|-------|
| **Follow-up Visitante** | PersonCreated | status=visitor | Add tag → Criar tarefa → Enviar e-mail → Se sem presença em 7d → Escalar | 0, 0, 60min, 7d |
| **Voluntário Ausente** | VolunteerNoShow | count_no_show >= 2 | Alertar líder → Criar tarefa de contato | 0, 0 |
| **Check-in Família** | ChildCheckIn | first_time | Vincular presença dos pais → Enviar boas-vindas | 0, 30min |
| **Primeira Doação** | DonationCreated | person.first_donation = true | Enviar agradecimento → Iniciar journey doador → Gerar recibo | 0, 0, 0 |
| **Evento Aberto** | EventPublished | type in (retreat, conference) | Enviar comunicação segmentada → Adicionar tag | 0, 0 |
| **Membro Inativo** | AttendanceRecorded | last_attendance > 60d | Alertar pastor → Criar caso de follow-up → Sugerir contato | 0, 0, 0 |
| **Líder Removido** | PersonStatusChanged | status=inactive AND is_leader | Reatribuir grupos → Notificar supervisor → Pedir novo líder | 0, 0, 1d |
| **Grupo Aniversariante** | Cron (diário) | person.dob = today | Enviar parabéns → Notificar líder do grupo | 9h manhã |
| **Escala Não Confirmada** | Cron (2d antes) | schedule.status = assigned e não confirmado | Push de lembre → Se não confirmar → Alertar coordenador | 0, 0 |
| **Grupo Saúde Baixa** | Cron (semanal) | group.health_score < 40 | Alertar supervisor → Sugerir visita → Recomendar conteúdo | 0, 0, 0 |

## Arquitetura de Execução

```
┌──────────────────────────────────────────────┐
│            WORKFLOW ENGINE                     │
│                                               │
│  Event → Queue → Executor → Step Handler     │
│                                               │
│  1. Evento disparado (ex: PersonCreated)      │
│  2. Engine encontra workflows com este trigger │
│  3. Avalia condições do trigger               │
│  4. Se passa → cria WorkflowExecution         │
│  5. Executa steps em ordem (BullMQ jobs)      │
│  6. Respeita delays (BullMQ delayed jobs)     │
│  7. Branching: avalia condições nos steps     │
│  8. Logging de cada step                      │
│  9. Status: completed / failed / cancelled    │
│ 10. Retry com backoff em falhas              │
└──────────────────────────────────────────────┘
```

## Segurança e Governança

| Aspecto | Regra |
|---------|-------|
| Escopo | Workflow só executa dentro do escopo do criador |
| Limite | Máximo 50 steps por workflow |
| Retenção | Logs retidos por 90 dias |
| Fail-safe | Desativa após 10 falhas consecutivas |
| Approval | Step de aprovação pausa execução |
| Rate limit | Máximo 100 execuções/hora por workflow |
| Auditoria | Toda execução registrada em AuditLog |
| Permissões | Só admin/líder pode criar/editar workflows |

---

# L. SEGURANÇA, GOVERNANÇA E PERMISSÕES

## Modelo RBAC + ABAC

```
┌───────────────────────────────────────────────┐
│  PERMISSION MODEL                              │
│                                                │
│  User ──→ Roles ──→ Permissions               │
│                  ──→ Scope (ABAC)              │
│                                                │
│  Permission = resource + action + scope        │
│  resource: people, services, groups, events,   │
│            donations, communications, content,  │
│            workflows, settings, reports         │
│  action: read, create, update, delete, export,  │
│          approve, manage                        │
│  scope: {                                      │
│    type: all | campus | ministry | group       │
│    ids: [1, 3, 5]                              │
│  }                                             │
└───────────────────────────────────────────────┘
```

## Roles Predefinidos

| Role | Descrição | Recursos | Escopo |
|------|-----------|----------|--------|
| **Super Admin** | Dono da conta EcclesiaOS | Todos | Toda org |
| **Admin** | Administrador da igreja | Todos exceto billing | Toda org |
| **Pastor Principal** | Liderança pastoral | Todos exceto billing | Toda org |
| **Secretaria** | Administrativo operacional | People, Events, Communication, Check-in | Toda org |
| **Tesouraria** | Financeiro | Donations, Funds, Reports financeiros | Toda org |
| **Líder de Ministério** | Líder de área | People (read), Groups, Services, Communication | Seu ministério |
| **Líder de Grupo** | Líder de célula | Group (seu), Members (seu grupo), Meetings | Seu grupo |
| **Coordenador Voluntários** | Gestão de escalas | Volunteers, Schedules, Services | Ministérios designados |
| **Voluntário** | Membro que serve | Próprias escalas, perfil | Pessoal |
| **Membro** | Membro ativo | Portal, grupos, eventos | Pessoal |
| **Visitante** | Primeira visita | Conteúdo público | Público |

## Permissões por Módulo

| Módulo | Create | Read | Update | Delete | Export |
|--------|--------|------|--------|--------|--------|
| People | Admin, Secretaria | Todos (escopo) | Admin, Pastor, Secretaria | Admin | Admin, Secretaria |
| Services | Admin, Líder | Líderes+ | Admin, Líder | Admin | Admin |
| Volunteers | Coord., Líder | Líderes+ | Coord., Líder | Coord. | Admin |
| Groups | Admin, Pastor | Todos | Líder (seu), Admin | Admin | Admin |
| Events | Admin, Líder | Todos | Organizer, Admin | Admin | Admin |
| Check-in | Equipe | Equipe | Equipe | — | Admin |
| Donations | Tesouraria | Tesouraria, Pastor | Tesouraria | Tesouraria | Tesouraria |
| Communication | Líderes+ | Criador, Admin | Criador, Admin | Admin | Admin |
| Content | Admin, Líder | Todos | Autor, Admin | Admin | Admin |
| Pastoral | Pastores | Autor, designados | Autor | Pastor princ. | — |
| Workflows | Admin | Admin | Admin | Admin | Admin |
| Settings | Super Admin, Admin | Admin | Admin | Super Admin | — |

## Permissões por Escopo

| Cenário | Comportamento |
|---------|--------------|
| Líder Campus Norte | Vê dados apenas do Campus Norte |
| Líder de Louvor | Vê voluntários do ministério de louvor |
| Líder de Célula | Vê apenas membros do seu grupo |
| Pastor Principal | Vê tudo (org-wide) |
| Tesouraria | Vê finanças de toda a org, mas não notas pastorais |

## Trilha de Auditoria

| Ação Sensível | Log Registrado |
|---------------|----------------|
| Criar/editar/deletar pessoa | Sim — com old/new values |
| Alterar permissões | Sim — quem, o quê, quando |
| Acessar nota pastoral | Sim — autor + viewer registrado |
| Exportar dados | Sim — quem exportou o quê |
| Impersonation | Sim — quem impersonou quem, duração |
| Alterar configurações da org | Sim |
| Processar reembolso | Sim — com approval chain |
| Deletar grupo/evento | Sim |

## LGPD / Privacy by Design

| Requisito | Implementação |
|-----------|--------------|
| Consentimento | `consent_given_at` + `consent_version` em Person |
| Direito de acesso | Export completo dos dados de uma pessoa |
| Direito de esquecimento | Soft delete → hard delete após período |
| Portabilidade | Export em formato estruturado (JSON/CSV) |
| Minimização | Só coletar dados necessários |
| Retenção | Política configurável por tipo de dado |
| Criptografia | TLS em trânsito, AES-256 em repouso |
| Dados sensíveis | Notas pastorais com criptografia extra |
| DPO | Contato do responsável na config da org |

## Impersonation

| Regra | Detalhe |
|-------|---------|
| Quem pode | Super Admin e Admin |
| Para quem | Qualquer usuário da org |
| Logging | Sempre registrado (impersonated_by no AuditLog) |
| Duração | Sessão expira em 30 min |
| Notificação | Opcional: notificar usuário quando impersonated |
| Restrição | Não impersonar Super Admin |

## Segregação de Funções

| Função Incompatível | Não pode ser combinada |
|--------------------|----------------------|
| Tesouraria + Pastoral | Quem vê finanças não vê notas pastorais |
| Líder de Grupo + próprio grupo (auto-aprovação) | Líder não pode auto-aprovar sua própria escala |
| Voluntário + Admin | Voluntário não tem acesso a configurações |

---

# M. DASHBOARDS E KPIs

## Dashboard Executivo (Pastor Principal)

| Widget | Métricas | Filtros | Alertas | Ação Derivada |
|--------|----------|---------|---------|--------------|
| **Visão Geral** | Total membros, visitantes novos, presença semanal, receita mensal | Campus, período | Score abaixo do threshold | Drill-down em qualquer métrica |
| **Funil de Relacionamento** | Visitantes → Frequentadores → Membros → Líderes (com taxas de conversão) | Campus, período | Conversão abaixo de 30% | "Criar campanha para visitantes" |
| **Engajamento** | % membros em grupos, % servindo, presença média | Ministério, campus | Membros sem grupo > 30% | "Sugerir grupos para membros" |
| **Saúde de Grupos** | Distribuição de health scores, grupos em alerta | Tipo, campus | Grupos com score < 40 | "Contatar líder do grupo" |
| **Voluntariado** | Vagas preenchidas, confirmações, absenteísmo | Ministério, período | Absenteísmo > 15% | "Recrutar voluntários" |
| **Financeiro** | Receita mensal, por fundo, doadores recorrentes, campanhas | Fundo, período | Receita abaixo da projeção | "Ver detalhes financeiros" |

## Dashboard de Grupos (Coordenador)

| Métrica | Filtros | Alerta | Ação |
|---------|---------|--------|------|
| Grupos ativos/inativos | Tipo, campus | Grupos sem reunião 30d+ | "Contatar líder" |
| Health Score médio | — | Média caindo | "Revisar estratégia" |
| Membros sem grupo | Campus | > 30% sem grupo | "Criar novos grupos" |
| Multiplicações no trimestre | — | Zero multiplicações | "Ativar pipeline" |

## Dashboard de Voluntariado (Coordenador)

| Métrica | Filtros | Alerta | Ação |
|---------|---------|--------|------|
| Vagas abertas por ministério | Ministério, data | > 5 vagas abertas | "Recrutar" |
| Taxa de confirmação | Período | < 70% | "Melhorar comunicação" |
| Absenteísmo | Voluntário, função | > 20% | "Conversar com voluntário" |
| Carga por voluntário | Voluntário | > 3x/mês | "Redistribuir" |

## Dashboard Financeiro (Tesouraria)

| Métrica | Filtros | Alerta | Ação |
|---------|---------|--------|------|
| Receita mensal | Fundo, período | Tendência negativa | "Analisar causas" |
| Doadores recorrentes | — | Queda > 10% | "Contatar doadores" |
| Projeção vs realizado | Mês | Gap > 15% | "Revisar orçamento" |
| Doações por fundo | Fundo | Fundo sem receita | "Reposicionar" |

## Dashboard Pastoral

| Métrica | Filtros | Alerta | Ação |
|---------|---------|--------|------|
| Casos abertos | Tipo, prioridade | Casos urgentes > 3 | "Priorizar" |
| Visitantes sem follow-up | Dias | > 7 dias | "Atribuir tarefa" |
| Membros em risco | Campus | Health score < 30 | "Iniciar acompanhamento" |
| Aconselhamentos pendentes | — | > 5 pendentes | "Agendar" |

## Alertas Automatizados por Dashboard

| Alerta | Threshold | Frequência | Canal |
|--------|-----------|------------|-------|
| Visitantes sem follow-up | > 7 dias | Diário | Push + email |
| Grupo sem reunião | > 30 dias | Semanal | Push |
| Absenteísmo voluntário | > 20% | Semanal | Dashboard |
| Receita abaixo projeção | Gap > 15% | Mensal | Dashboard + email |
| Membro sem presença | > 60 dias | Semanal | Dashboard pastoral |
| Casos pastorais urgentes | > 3 abertos | Em tempo real | Push |
| Doador em risco | Score < 30 | Mensal | Dashboard |

---

# N. MVP, ROADMAP E PRIORIZAÇÃO

## Metodologia de Priorização: RICE

| Fator | Descrição |
|-------|-----------|
| **Reach** (Alcance) | Quantos usuários impactados por mês |
| **Impact** (Impacto) | Impacto por usuário (3=alto, 2=médio, 1=baixo) |
| **Confidence** (Confiança) | Certeza da estimativa (100%=alta, 80%=média, 50%=baixa) |
| **Effort** (Esforço) | Pessoa-meses para entregar |
| **Score** | (R × I × C) / E |

## Fase 1 — MVP (Meses 1-3)

| Épico | RICE Score | Prioridade |
|-------|-----------|------------|
| Auth + RBAC básico | Alto alcance, alto impacto, baixa complexidade | **P0** |
| People CRM básico | Alto alcance, alto impacto | **P0** |
| Grupos básico | Alto alcance, médio impacto | **P1** |
| Cultos + Planos | Médio alcance, alto impacto | **P1** |
| Escalas básico | Médio alcance, alto impacto | **P1** |
| Portal do membro (leitura) | Alto alcance, médio impacto | **P1** |
| Check-in básico | Médio alcance, médio impacto | **P2** |

**MVP = Auth + People + Grupos + Cultos + Escalas + Portal básico**

## Fase 2 — Versão 1 Robusta (Meses 4-8)

| Épico | RICE Score | Prioridade |
|-------|-----------|------------|
| Eventos + Inscrições | Médio alcance, alto impacto | **P0** |
| Comunicação + Campanhas | Alto alcance, alto impacto | **P0** |
| Workflows/Automações | Alto alcance, alto impacto | **P0** |
| Doações + Financeiro | Médio alcance, alto impacto | **P1** |
| Check-in avançado (crianças) | Médio alcance, alto impacto | **P1** |
| Dashboard Analytics | Alto alcance, alto impacto | **P0** |
| App Mobile (RN) | Alto alcance, alto impacto | **P0** |
| Pastoreio/Follow-up | Médio alcance, alto impacto | **P1** |
| Conteúdo/Sermões | Baixo-médio alcance, médio impacto | **P2** |

## Fase 3 — Versão 2 com IA (Meses 9-14)

| Épico | RICE Score | Prioridade |
|-------|-----------|------------|
| IA: Sugestão de escala | Médio alcance, alto impacto | **P0** |
| IA: Health Score preditivo | Alto alcance, alto impacto | **P0** |
| IA: Follow-up prioritário | Médio alcance, alto impacto | **P0** |
| IA: Match pessoa-grupo | Alto alcance, médio impacto | **P1** |
| IA: Geração de comunicação | Médio alcance, médio impacto | **P1** |
| IA: Insights de dashboard | Alto alcance, médio impacto | **P1** |
| IA: Resumo de sermão | Baixo alcance, médio impacto | **P2** |
| Busca avançada (Meilisearch) | Alto alcance, médio impacto | **P0** |
| Journey Builder avançado | Médio alcance, alto impacto | **P1** |

## Fase 4 — Enterprise (Meses 15-20)

| Épico | Prioridade |
|-------|-----------|
| Multi-igreja / Denominação | P1 |
| Marketplace de integrações | P1 |
| API GraphQL | P1 |
| SDK público | P2 |
| IA preditiva avançada | P1 |
| Benchmarking anonímizado | P2 |
| SSO/SAML enterprise | P2 |
| White-label | P2 |

---

# O. ESTRATÉGIA DE IMPLEMENTAÇÃO

## Ordem de Construção

```
Mês 1-2:    Fundação
            ├── Infraestrutura (DB, auth, CI/CD, design system)
            ├── Auth + RBAC
            └── People CRM core

Mês 3:      Operação Básica
            ├── Grupos
            ├── Cultos + Planos
            ├── Escalas
            └── Portal básico

Mês 4-5:    Engajamento
            ├── Eventos + Inscrições
            ├── Comunicação
            ├── Check-in avançado
            └── App Mobile v1

Mês 6-7:    Inteligência
            ├── Workflows/Automações
            ├── Dashboard Analytics
            ├── Financeiro
            └── Pastoreio

Mês 8-10:   IA
            ├── IA Escalas
            ├── IA Health Score
            ├── IA Follow-up
            ├── IA Match
            └── Busca avançada

Mês 11+:    Maturação
            ├── IA avançada
            ├── Enterprise features
            └── Marketplace
```

## Estratégia de Rollout

| Fase | Estratégia | Critério de Sucesso |
|------|-----------|-------------------|
| Alpha | 3-5 igrejas parceiras (amigas) | Feedback qualitativo, bugs críticos |
| Beta | 20-30 igrejas (diversos portes) | Adoção, retenção, NPS > 50 |
| GA | Lançamento público | Conversão trial → pago > 20% |
| Scale | Marketing + vendas ativas | MRR crescendo, churn < 5% |

## Piloto com Igrejas

| Critério | Seleção |
|----------|---------|
| Tamanho | 2 pequenas, 2 médias, 1 grande |
| Tech-savvy | Pelo menos 2 com equipe técnica |
| Denominação | Diversificada (pentecostal, tradicional, emergente) |
| Engajamento | Dispostas a dar feedback semanal |
| Migração | Pelo menos 2 vindo de Planning Center ou similar |

## Onboarding

1. **Wizard de setup** (10 perguntas): nome, campus, ministérios, denominação, fuso, idioma
2. **Template selector**: perfil de igreja pré-configura módulos
3. **Import CSV**: mapeamento de colunas, preview, execução
4. **Checklist de configuração**: passos obrigatórios e opcionais
5. **Tour guiado**: interactive walkthrough por módulo
6. **Suporte dedicado**: 30 dias de onboarding com CSM

## Migração de Data

| Origem | Estratégia |
|--------|-----------|
| Planning Center | API de importação + CSV |
| Excel/planilhas | Importador CSV com mapeamento |
| Church Community Builder | Importador dedicado |
| Outros | CSV genérico + mapeamento manual |
| Papel | Formulário de entrada manual + OCR (futuro) |

## Modelo de Planos/Preço (Conceitual)

| Plano | Preço | Recursos | Público |
|-------|-------|----------|---------|
| **Free** | R$ 0 | Até 100 pessoas, 1 campus, módulos básicos | Igrejas iniciantes |
| **Basic** | R$ 97/mês | Até 500 pessoas, 2 campus, workflows, app | Igrejas pequenas |
| **Pro** | R$ 297/mês | Até 2.000 pessoas, campus ilimitados, IA, financeiro | Igrejas médias |
| **Enterprise** | R$ 797+/mês | Ilimitado, multi-igreja, SSO, suporte dedicado | Grandes/mega-igrejas |

**Receita adicional:** Setup/migração (one-time R$ 500-2.000), treinamentos, consultoria

---

# P. ENTREGAS FINAIS

## 1. Resumo Executivo

**EcclesiaOS** é uma plataforma SaaS de Church Management System que centraliza gestão de pessoas, cultos, voluntários, grupos, eventos, finanças e comunicação em uma experiência unificada, inteligente e mobile-first.

**Diferenciais principais vs. Planning Center:**
1. IA assistiva em 10+ cenários operacionais (escalas, follow-up, health scores)
2. Motor de automação visual acessível a leigos
3. Base única de pessoas com timeline 360°
4. Dashboards com insights automáticos e ações derivadas
5. Design system coeso e mobile-first
6. Pricing acessível com free tier
7. API-first com GraphQL e webhooks
8. Privacy by design (LGPD nativo)

**Stack recomendada:** Next.js 15 + React Native/Expo + NestJS + PostgreSQL + Redis + Meilisearch + S3/R2

**Arquitetura:** Monólito modular com caminho para microsserviços, event-driven, multi-tenant com RLS

**Roadmap:** MVP em 3 meses → v1 robusta em 8 meses → IA em 12 meses → Enterprise em 18 meses

## 2. Diagrama Textual da Arquitetura

```
                         ┌─────────────────┐
                         │   Cloudflare    │
                         │  CDN + WAF      │
                         └────────┬────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
              ┌─────┴─────┐ ┌────┴────┐ ┌─────┴─────┐
              │  Web App  │ │App Mobile│ │Portal    │
              │ Next.js   │ │ RN+Expo │ │Público   │
              └─────┬─────┘ └────┬────┘ └─────┬─────┘
                    │             │             │
                    └─────────────┼─────────────┘
                                  │ HTTPS
                    ┌─────────────┴─────────────┐
                    │     API (NestJS)          │
                    │  Auth + RBAC + Rate Limit │
                    └─────────────┬─────────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │      MONÓLITO MODULAR                 │
              │  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ │
              │  │Ppl │ │Svc │ │Grp │ │Evn │ │Don │ │
              │  └────┘ └────┘ └────┘ └────┘ └────┘ │
              │  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ │
              │  │Vol │ │Chk │ │Com │ │Wrk │ │ AI │ │
              │  └────┘ └────┘ └────┘ └────┘ └────┘ │
              │         Event Bus (BullMQ)           │
              └───────────────────┬───────────────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
        ┌─────┴─────┐     ┌──────┴─────┐    ┌───────┴──────┐
        │PostgreSQL │     │   Redis    │    │  S3/R2       │
        │+ RLS      │     │+ BullMQ    │    │  Storage     │
        │+ GIN      │     │+ Cache     │    │              │
        └───────────┘     └────────────┘    └──────────────┘

        ┌───────────┐     ┌──────────┐     ┌──────────────┐
        │Meilisearch│     │  Sentry  │     │ AI Service   │
        │           │     │          │     │(OpenAI API)  │
        └───────────┘     └──────────┘     └──────────────┘
```

## 3. Stack Recomendada

| Camada | Tecnologia | Por quê |
|--------|-----------|---------|
| **Frontend Web** | Next.js 15 + React 19 + TS | SSR, SEO, ecossistema, type safety |
| **Mobile** | React Native + Expo | Reuso de código, DX, performance adequada |
| **CSS** | Tailwind + shadcn/ui | Design system coeso, customização total |
| **Backend** | NestJS + TypeScript | Arquitetura modular, DI, mesma lang do front |
| **ORM** | Prisma | Type safety, migrations, DX |
| **Database** | PostgreSQL 16 | RLS, JSONB, full-text, confiável |
| **Cache/Filas** | Redis + BullMQ | Simples, confiável, retries |
| **Busca** | Meilisearch | Typo-tolerant, open-source, fácil |
| **Storage** | Cloudflare R2 | Sem egress fees, S3-compatible |
| **Auth** | JWT + Magic Link + MFA | Flexível, seguro, sem senha opcional |
| **IA** | OpenAI API + pgvector | LLM state-of-art + embeddings locais |
| **Observabilidade** | Sentry + Prometheus + Grafana | Error tracking + métricas |
| **CI/CD** | GitHub Actions | Integrado ao workflow |
| **Deploy** | AWS ECS ou Render | Escalável, gerenciado |

## 4. Mapa de Módulos por Prioridade

```
PRIORIDADE P0 (MVP — Meses 1-3)
███████████████████████████████████████
1. Auth + RBAC
2. People CRM Core
3. Grupos Básico
4. Cultos + Planos
5. Escalas Básico
6. Portal Leitura

PRIORIDADE P1 (v1 — Meses 4-8)
██████████████████████████████
7. Eventos + Inscrições
8. Comunicação + Campanhas
9. Workflows/Automações
10. Dashboard Analytics
11. App Mobile
12. Financeiro
13. Check-in Avançado
14. Pastoreio

PRIORIDADE P2 (v2 IA — Meses 9-14)
████████████████████
15. IA Escalas
16. IA Health Score
17. IA Follow-up
18. IA Match Pessoa-Grupo
19. IA Geração de Comunicação
20. IA Insights Dashboard
21. Busca Avançada
22. Conteúdo/Sermões

PRIORIDADE P3 (Enterprise — Meses 15+)
████████████
23. Multi-igreja
24. Marketplace
25. GraphQL API
26. SSO/SAML
27. IA Preditiva Avançada
28. White-label
```

## 5. Estrutura de Pastas/Projeto

```
ecclesia-os/
├── apps/
│   ├── web/                          # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/                  # App Router
│   │   │   │   ├── (auth)/           # Login, register, MFA
│   │   │   │   ├── (dashboard)/      # Dashboard por perfil
│   │   │   │   ├── (modules)/        # Módulos (people, groups, etc.)
│   │   │   │   ├── (portal)/         # Portal do membro
│   │   │   │   └── api/              # API routes (BFF)
│   │   │   ├── components/           # Componentes UI
│   │   │   │   ├── ui/               # shadcn/ui primitives
│   │   │   │   ├── layout/           # Sidebar, TopBar, etc.
│   │   │   │   └── modules/          # Componentes por módulo
│   │   │   ├── hooks/                # Custom hooks
│   │   │   ├── lib/                  # Utilities, API client
│   │   │   └── stores/               # Zustand stores
│   │   └── package.json
│   │
│   ├── mobile/                        # React Native + Expo
│   │   ├── src/
│   │   │   ├── app/                   # Expo Router
│   │   │   ├── components/            # Componentes mobile
│   │   │   ├── hooks/                 # Custom hooks
│   │   │   └── lib/                   # API client, utils
│   │   └── package.json
│   │
│   └── api/                           # NestJS backend
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── common/                # Guards, interceptors, pipes
│       │   ├── config/                # Configurações
│       │   ├── database/              # Prisma, migrations
│       │   ├── modules/
│       │   │   ├── auth/              # Auth module
│       │   │   ├── people/            # People CRM
│       │   │   ├── services/          # Cultos/planos
│       │   │   ├── volunteers/        # Voluntários/escalas
│       │   │   ├── groups/            # Grupos/células
│       │   │   ├── events/            # Eventos/inscrições
│       │   │   ├── checkin/           # Check-in/presença
│       │   │   ├── donations/         # Doações/finanças
│       │   │   ├── communication/     # Comunicação/campanhas
│       │   │   ├── workflows/         # Automações
│       │   │   ├── content/           # Sermões/arquivos
│       │   │   ├── pastoral/          # Pastoreio/follow-up
│       │   │   ├── analytics/         # Dashboards/KPIs
│       │   │   ├── ai/                # AI Copilot
│       │   │   └── admin/             # Config/governança
│       │   └── events/                # Event bus handlers
│       └── package.json
│
├── packages/
│   ├── ui/                            # Design system compartilhado
│   ├── types/                         # TypeScript types compartilhados
│   ├── api-client/                    # Client API tipado
│   ├── eslint-config/                 # Config ESLint
│   └── tailwind-config/              # Config Tailwind
│
├── prisma/                            # Schema Prisma (monorepo root)
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── infra/
│   ├── docker-compose.yml             # Dev environment
│   ├── terraform/                     # Infra as code
│   └── k8s/                           # Kubernetes manifests (futuro)
│
├── .github/workflows/                 # CI/CD
│   ├── ci.yml
│   ├── deploy-staging.yml
│   └── deploy-prod.yml
│
├── turbo.json                         # Turborepo config
├── package.json                       # Root package.json
└── README.md
```

## 6. Backlog Inicial: Épico → Features → User Stories

### Épico 1: Fundação da Plataforma
| Feature | User Stories |
|---------|-------------|
| **F1. Auth** | • Como usuário, quero logar com email/senha • Como membro, quero logar com magic link • Como admin, quero ativar MFA • Como usuário, quero recuperar senha |
| **F2. RBAC** | • Como admin, quero criar roles customizadas • Como sistema, quero filtrar dados por escopo de permissão |
| **F3. Design System** | Como dev, quero componentes reutilizáveis consistentes |
| **F4. Multi-tenant** | • Como sistema, quero isolar dados por org • Como Super Admin, quero gerenciar tenants |

### Épico 2: People CRM
| Feature | User Stories |
|---------|-------------|
| **F5. Cadastro** | • Como secretaria, quero cadastrar pessoas • Como sistema, quero detectar duplicatas |
| **F6. Perfil** | • Como usuário, quero ver perfil completo • Como líder, quero ver timeline da pessoa |
| **F7. Households** | • Como admin, quero agrupar famílias |
| **F8. Tags** | • Como usuário, quero taggear pessoas • Como sistema, quero aplicar tags automáticas via workflow |
| **F9. Importação** | • Como admin, quero importar CSV de pessoas |
| **F10. Busca** | • Como usuário, quero buscar pessoas por nome, tag, status |

### Épico 3: Grupos
| Feature | User Stories |
|---------|-------------|
| **F11. CRUD Grupos** | • Como admin, quero criar grupos com líder e membros |
| **F12. Reuniões** | • Como líder, quero registrar encontros com presença e notas |
| **F13. Health Score** | • Como sistema, quero calcular score de saúde do grupo |
| **F14. Match** | • Como membro, quero encontrar grupo ideal (IA) |

### Épico 4: Cultos e Escalas
| Feature | User Stories |
|---------|-------------|
| **F15. Planos de Culto** | • Como líder, quero criar planos de culto com template |
| **F16. Escalas** | • Como coordenador, quero montar escalas • Como voluntário, quero confirmar/recusar escala |
| **F17. Trocas** | • Como voluntário, quero solicitar troca de escala |
| **F18. IA Escalas** | • Como coordenador, quero sugestão automática de escala |

### Épico 5: Eventos
| Feature | User Stories |
|---------|-------------|
| **F19. CRUD Eventos** | • Como organizer, quero criar eventos com inscrição |
| **F20. Inscrições** | • Como membro, quero me inscrever em eventos • Como organizer, quero gerenciar inscritos |
| **F21. Pagamentos** | • Como membro, quero pagar inscrição online |
| **F22. Check-in** | • Como equipe, quero fazer check-in por QR code |

### Épico 6: Comunicação
| Feature | User Stories |
|---------|-------------|
| **F23. Campanhas** | • Como comunicador, quero enviar e-mails segmentados |
| **F24. Journeys** | • Como admin, quero criar jornadas automatizadas |
| **F25. Push/SMS** | • Como sistema, quero enviar push notifications |

### Épico 7: Workflows
| Feature | User Stories |
|---------|-------------|
| **F26. Builder** | • Como admin, quero criar workflows visuais |
| **F27. Templates** | • Como admin, quero usar templates prontos |
| **F28. Execution** | • Como sistema, quero executar workflows com retries e logs |

### Épico 8: Financeiro
| Feature | User Stories |
|---------|-------------|
| **F29. Doações** | • Como membro, quero doar online • Como tesouraria, quero registrar doações manuais |
| **F30. Recorrência** | • Como doador, quero configurar doação recorrente |
| **F31. Relatórios** | • Como tesouraria, quero gerar relatórios financeiros |

### Épico 9: App Mobile
| Feature | User Stories |
|---------|-------------|
| **F32. App Membro** | • Como membro, quero ver escalas, grupos, eventos no app |
| **F33. Check-in Mobile** | • Como membro, quero fazer check-in pelo app |
| **F34. Notificações** | • Como membro, quero receber push notifications |

### Épico 10: IA
| Feature | User Stories |
|---------|-------------|
| **F35. IA Escalas** | • Como coordenador, quero escala sugerida por IA |
| **F36. IA Health** | • Como pastor, quero health score preditivo |
| **F37. IA Follow-up** | • Como pastor, quero follow-ups priorizados |
| **F38. IA Comunicação** | • Como comunicador, quero drafts gerados por IA |

## 7. Top 10 Riscos e Mitigações

| # | Risco | Impacto | Probabilidade | Mitigação |
|---|-------|---------|--------------|-----------|
| 1 | **Escopo creep** — tentar fazer tudo de uma vez | Alto | Alta | MVP rigoroso, dizer não, backlog priorizado |
| 2 | **Complexidade de IA** — prometer mais do que entregar | Alto | Média | Começar com regras simples, evoluir para ML. Sempre com supervisão humana. |
| 3 | **Adoção lenta** — igrejas resistentes a mudar de ferramenta | Alto | Média | Onboarding impecável, migração assistida, free trial generoso |
| 4 | **Performance com multi-tenant** — RLS não escala | Médio | Baixa | Benchmarking cedo, índices otimizados, sharding se necessário |
| 5 | **Segurança de dados sensíveis** — vazamento de notas pastorais | Crítico | Baixa | Criptografia extra, acesso restrito, auditoria rigorosa, pentest |
| 6 | **Dependência de LLM externo** — custo, latência, disponibilidade | Médio | Média | Cache de responses, fallback para regras, rate limiting |
| 7 | **Monólito ficando grande demais** | Médio | Alta | Módulos bem definidos desde o início. Extrair quando doer. |
| 8 | **UX não ser realmente mobile-first** | Alto | Média | Design review mobile-first. Testar em dispositivo real. |
| 9 | **Concorrente lançar feature similar** | Médio | Alta | Diferenciação em UX + IA + automação. Velocidade de execução. |
| 10 | **Churn alto nos primeiros meses** | Crítico | Média | Onboarding dedicado, CSM para primeiros clientes, feedback contínuo |

---

# FIM DA DOCUMENTAÇÃO

**EcclesiaOS** — O sistema operacional para a vida da igreja.

*Documento versão 1.0 — Abril 2026*

