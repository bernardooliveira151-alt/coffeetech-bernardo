const express = require('express');
const connectDB = require('./db'); // Importa a chave

const app = express();
const PORT = 3000;

// Configurações (Middlewares)
app.use(express.json()); // Aprende a ler JSON
app.use(express.static('public')); // Serve o site (index.html)

// A função que liga tudo
const startServer = async () => {
  try {
    // 1. Tenta abrir a despensa PRIMEIRO
    await connectDB();

    // 2. Se deu certo, abre o restaurante para os clientes
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });

  } catch (error) {
    console.log('Falha ao iniciar o servidor');
  }
};

startServer();

