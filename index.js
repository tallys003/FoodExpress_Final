const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();

// Isso é obrigatório para o Thunder Client funcionar
app.use(express.json());

// RF08 - Cadastrar Produto
app.post('/produtos', async (req, res) => {
  try {
    const { nome, preco, estoque } = req.body;
    const produto = await prisma.produto.create({
      data: { nome, preco, estoque }
    });
    res.status(201).json(produto);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao cadastrar", detalhe: error.message });
  }
});

// RF03 - Visualizar Produtos
app.get('/produtos', async (req, res) => {
  const produtos = await prisma.produto.findMany();
  res.status(200).json(produtos);
});

// RF04 - Adicionar ao Carrinho
app.post('/carrinho', async (req, res) => {
  try {
    const { produto_id, quantidade } = req.body;
    const item = await prisma.itemCarrinho.create({
      data: { produto_id, quantidade }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ erro: "Erro no carrinho", detalhe: error.message });
  }
});

// Liga o servidor
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000! Tudo pronto!');
});