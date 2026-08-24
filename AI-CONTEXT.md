
# [CONTEXTO TÉCNICO] Documentação Técnica - Connect Senac

**Atenção:** Este documento contém as regras de negócio, a arquitetura de software, as rotas de API, o modelo de dados e as convenções do sistema **Connect Senac**.

---

## 1. Visão Geral do Projeto
* **Nome:** Connect Senac
* **Status:** Versão Final (MVP V2.0 - Pronto para Produção)
* **Objetivo:** Sistema web responsivo para agendamento de modelos voluntários em cursos práticos de estética/beleza do SENAC, com foco em redução de absenteísmo, automatização da pauta dos docentes e métricas para coordenação.
* **Hospedagem:** Render / Railway / Fly.io / VPS (Web Service Node.js).

---

## 2. Stack Tecnológica
* **Back-end:** Node.js (v20+ LTS), Express.js (v5), CORS, Dotenv, Node-Cron.
* **Front-end:** HTML5, CSS3, JavaScript (Vanilla ES6+), Bootstrap 5 (via CDN).
* **Banco de Dados:** PostgreSQL hospedado no **Supabase** (`@supabase/supabase-js`).
* **Segurança:** Autenticação Stateless via JWT (`jsonwebtoken`), Criptografia de senhas com `bcrypt` (10 salt rounds) e verificação em tempo real de bloqueio (`is_bloqueado`).
* **Arquitetura:** Monolito unificado. O Front-end é servido estaticamente pelo próprio Express via `app.use(express.static(path.join(__dirname, 'frontend')));`.

---

## 3. Estrutura de Diretórios
```text
connect-senac/
├── backend/
│   ├── config/
│   │   └── database.js               # Conexão com o Supabase Client
│   ├── controllers/
│   │   ├── adminController.js        # Usuários, moderação, colaboradores, pautas globais
│   │   ├── agendamentoController.js  # Criar, listar, cancelar e override administrativo
│   │   ├── cursoController.js        # CRUD de cursos e vitrine
│   │   ├── dashboardController.js    # Métricas agregadas e taxas
│   │   ├── disponibilidadeController.js # Grade de horários e vagas
│   │   ├── feedbackController.js     # Avaliações (1-5 estrelas e depoimentos)
│   │   ├── profissionalController.js # Pauta do professor e presença
│   │   └── usuarioController.js      # Registro, login, esqueci/redefinir senha
│   ├── cron/
│   │   └── notificador.js            # Lembretes automáticos 24h e 3h antes
│   ├── middlewares/
│   │   ├── authMiddleware.js         # Validação de JWT e checagem de bloqueio
│   │   └── rbacMiddleware.js         # Controle de acesso por perfil
│   └── routes/
│       ├── adminRoutes.js            # /api/admin/*
│       ├── agendamentoRoutes.js      # /api/agendamentos/*
│       ├── cursoRoutes.js            # /api/cursos/*
│       ├── dashboardRoutes.js        # /api/dashboard/*
│       ├── disponibilidadeRoutes.js  # /api/disponibilidades/*
│       ├── feedbackRoutes.js         # /api/feedbacks/*
│       ├── profissionalRoutes.js     # /api/profissional/*
│       └── usuarioRoutes.js          # /api/usuarios/*
├── frontend/
│   ├── admin.html                    # Painel da Coordenação / Administrador
│   ├── cadastro.html                 # Registro com consentimento LGPD
│   ├── esqueci-senha.html            # Solicitação de recuperação
│   ├── index.html                    # Login com redirecionamento RBAC
│   ├── painel.html                   # Área do Candidato (Vitrine e Meus Agendamentos)
│   ├── profissional.html             # Área do Docente (Pauta e Presenças)
│   ├── redefinir-senha.html          # Redefinição com token
│   └── js/
│       ├── admin.js                  # Lógica do painel admin
│       ├── auth.js                   # Autenticação e recuperação
│       └── painel.js                 # Lógica da área do modelo
├── .env                              # PORT, JWT_SECRET, SUPABASE_URL, SUPABASE_KEY
├── package.json
└── server.js                         # Ponto de entrada do servidor
```

---

## 4. Regras de Negócio e Segurança

1. **RBAC (Role-Based Access Control):**
   - `candidato`: Acesso à vitrine de cursos, agendamentos próprios e envio de feedback para serviços concluídos.
   - `profissional`: Acesso às turmas que leciona, visualização de modelos inscritos, confirmação de presença (`concluido`) e cancelamento de faltas.
   - `coordenador`: Acesso ao dashboard de métricas, pautas globais, gestão de cursos e visualização/exclusão restrita de candidatos.
   - `admin`: Acesso irrestrito (bloquear usuários, trocar perfis, criar colaboradores e cancelamento administrativo forçado).

2. **LGPD no Cadastro:**
   - `consentimento_termos` (obrigatório) e `consentimento_imagem` (opcional).

3. **Prevenção de Overbooking e Duplicidade:**
   - Não é permitido agendar se `vagas_ocupadas >= vagas_totais`.
   - Um usuário não pode se inscrever duas vezes no mesmo horário (`UNIQUE (usuario_id, disponibilidade_id)`).

4. **Regra de Cancelamento (2 Horas):**
   - O candidato só pode cancelar com mais de 2 horas de antecedência do horário agendado.
   - Cancelamentos (seja pelo candidato, professor ou admin) decrementam automaticamente `vagas_ocupadas` para liberar o espaço.

5. **Avaliações (Feedback):**
   - Somente permitidas após o serviço ser marcado como `concluido`.
   - Limite estrito de 1 avaliação por agendamento (`UNIQUE (agendamento_id)`).

6. **Notificações em Segundo Plano (CRON):**
   - O motor varre agendamentos confirmados e emite lembretes para 24h e 3h de antecedência.

---

Se você me compreendeu, responda apenas: "Contexto Connect Senac MVP assimilado com sucesso!