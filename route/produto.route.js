import express from "express";
import Produto from "../src/models/Produto.js"; // Lembre-se de ajustar o caminho/extensão se necessário

const router = express.Router();

// 1. GET - Buscar todos os produtos
router.get("/", async (req, res) => {
  try {
    const produtos = await Produto.find();
    res.json(produtos);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao buscar produtos", erro: erro.message });
  }
});

// 2. POST - Cadastrar novo produto
router.post("/", async (req, res) => {
  try {
    const novoProduto = await Produto.create(req.body);
    res.status(201).json(novoProduto);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao cadastrar produto", erro: erro.message });
  }
});

// 3. PUT - Atualizar produto procurando pelo JSON (ex: nome_produto)
router.put("/", async (req, res) => {
  try {
    // Busca pelo campo nome_produto enviado no Body e atualiza com o restante
    const produtoAtualizado = await Produto.findOneAndUpdate(
      { nome_produto: req.body.nome_produto },
      req.body,
      { new: true }
    );

    if (!produtoAtualizado) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    res.json(produtoAtualizado);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao atualizar produto", erro: erro.message });
  }
});

// 4. DELETE - Deletar produto procurando pelo JSON (ex: nome_produto)
router.delete("/", async (req, res) => {
  try {
    // Busca e apaga pelo nome_produto informado no Body
    const produtoDeletado = await Produto.findOneAndDelete({ nome_produto: req.body.nome_produto });

    if (!produtoDeletado) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    res.json({ mensagem: "Produto deletado com sucesso!", produto: produtoDeletado });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao deletar produto", erro: erro.message });
  }
});

export default router;