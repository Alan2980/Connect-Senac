# 🎓 Connect Senac

> Sistema Web completo para agendamento de modelos voluntários em cursos práticos de beleza e estética do SENAC.

---

## 📌 Sobre o Projeto

O **Connect Senac** foi desenvolvido para conectar a comunidade aos cursos práticos do SENAC, automatizando o preenchimento de vagas para modelos em aulas de estética, barbearia, cabeleireiro e maquiagem.

### Principais Benefícios:
- 📉 **Redução de Absenteísmo**: Notificações e lembretes automáticos para modelos antes do horário agendado.
- ⚡ **Gestão em Tempo Real**: Pautas automatizadas para docentes e controle de frequência instantâneo.
- 🔒 **Conformidade LGPD**: Registro explícito de consentimento para termos de uso e autorização de imagem.
- 🛡️ **Segurança RBAC**: Controle granular de acesso baseado em 4 perfis (`candidato`, `profissional`, `coordenador`, `admin`).
- ⭐ **Garantia de Qualidade**: Sistema de avaliação de 1 a 5 estrelas e depoimentos pós-atendimento.

---

## 🛠️ Stack Tecnológica

- **Back-end**: [Node.js](https://nodejs.org/) (v20+ LTS) com [Express 5](https://expressjs.com/)
- **Banco de Dados**: [Supabase (PostgreSQL)](https://supabase.com/) com integridade referencial, constraints `UNIQUE` e Views analíticas
- **Autenticação**: JWT (`jsonwebtoken`) Stateless + Criptografia com `bcrypt`
- **Tarefas Agendadas**: `node-cron`
- **Front-end**: HTML5 semântico, CSS3 moderno, JavaScript Vanilla (ES6+) e Bootstrap 5

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js instalado (v18+)
- Conta e banco configurados no [Supabase](https://supabase.com/)

### 1. Clonar o repositório e instalar dependências
```bash
# Entrar no diretório
cd connect-senac

# Instalar dependências
npm install
```

### 2. Configurar as Variáveis de Ambiente
Crie ou edite o arquivo `.env` na raiz do projeto com os seguintes valores:

```env
PORT=3000
JWT_SECRET=sua_chave_secreta_jwt_super_segura

SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_PUBLISHABLE_KEY=sua_chave_publica
SUPABASE_KEY=sua_chave_service_role_ou_anon
```

### 3. Iniciar o Servidor
```bash
# Modo de desenvolvimento (com nodemon)
npm run dev

# Modo de produção
npm start
```

O servidor estará disponível em: `http://localhost:3000`

---

## 📱 Estrutura de Telas e Acessos

| Perfil | Tela Principal | Descrição |
| :--- | :--- | :--- |
| **Visitante** | `index.html` / `cadastro.html` | Login, cadastro com LGPD e recuperação de senha. |
| **Candidato (Modelo)** | `painel.html` | Vitrine de cursos, agendamento por data/hora, cancelamento e avaliações. |
| **Docente (Professor)** | `profissional.html` | Pauta de turmas, lista de modelos, confirmação de presença (`concluido`) e cancelamento de faltas com contato WhatsApp. |
| **Coordenação / Admin** | `admin.html` | Dashboard de métricas, pautas globais, cadastro de cursos e vagas, moderação de usuários e criação de colaboradores. |

---

## 🛡️ Regras de Negócio e Segurança

1. **Prevenção de Overbooking**: Vagas limitadas por horário com bloqueio automático ao atingir a capacidade.
2. **Duplicidade**: O mesmo usuário não pode se inscrever mais de uma vez no mesmo horário.
3. **Cancelamento Antecipado**: O modelo só pode cancelar com no mínimo **2 horas** de antecedência.
4. **Devolução Automática de Vaga**: Qualquer cancelamento (pelo modelo, professor ou coordenação) reabre imediatamente a vaga para outros candidatos.
5. **Avaliações**: Apenas modelos com agendamento no status `concluido` podem enviar notas e comentários.

---

## 📄 Licença
Este projeto é de uso educacional e institucional para o SENAC.
