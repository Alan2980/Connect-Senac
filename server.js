// server.js
require('dotenv').config(); // Carrega as variáveis do arquivo .env
require('./backend/cron/notificador')
const express = require('express');
const cors = require('cors');
const db = require('./backend/config/database');
const usuarioRoutes = require('./backend/routes/usuarioRoutes');
const agendamentoRoutes = require('./backend/routes/agendamentoRoutes');
const cursoRoutes = require('./backend/routes/cursoRoutes');
const disponibilidadeRoutes = require('./backend/routes/disponibilidadeRoutes');
const dashboardRoutes = require('./backend/routes/dashboardRoutes')
const adminRoutes = require('./backend/routes/adminRoutes');
const profissionalRoutes = require('./backend/routes/profissionalRoutes');
const feedbackRoutes = require('./backend/routes/feedbackRoutes');
const path = require('path'); // Adicione esta linha para lidar com caminhos de pastas




const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // Libera o acesso do Front-end
app.use(express.json()); // Ensina o Express a entender requisições no formato JSON

// A LINHA MÁGICA DA OPÇÃO 2:
// Isto diz ao Node.js: "Qualquer ficheiro HTML, CSS ou JS que estiver na pasta 'frontend', entregue ao utilizador"
app.use(express.static(path.join(__dirname, 'frontend')));


// Rota de teste simples
app.get('/api/status', (req, res) => {
    res.json({ mensagem: "Servidor Connect Senac rodando com sucesso!", status: "OK" });
});


// Usando as rotas na API
// Todas as rotas de usuário terão o prefixo /api/usuarios
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/agendamentos', agendamentoRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/disponibilidades', disponibilidadeRoutes);
app.use('/api/dashboard', dashboardRoutes); // Adicione esta linha para as métricas do dashboard
app.use('/api/admin', adminRoutes); // Adicione esta linha para as rotas de administração
app.use('/api/profissional', profissionalRoutes); // Adicione esta linha para as rotas de profissional
app.use('/api/feedbacks', feedbackRoutes); // Adicione esta linha para as rotas de feedbacks

// Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}/api/status`);
});