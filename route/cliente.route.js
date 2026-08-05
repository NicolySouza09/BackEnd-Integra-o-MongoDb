import express from "express";
import Cliente from "../src/models/Cliente.js"; // Lembre-se de colocar .js no final

const router = express.Router();

// 1. GET - Listar todos os clientes
router.get("/", async (req, res) => {
  try {
    const clientes = await Cliente.find();
    res.json(clientes);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao buscar clientes", erro: erro.message });
  }
});

// 2. POST - Cadastrar novo cliente
router.post("/", async (req, res) => {
  try {
    const novoCliente = await Cliente.create(req.body);
    res.status(201).json(novoCliente);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao cadastrar cliente", erro: erro.message });
  }
});

// PUT - Atualizar cliente procurando pelos dados do JSON
router.put("/", async (req, res) => {
  try {
    // Procura pelo CPF vindo no JSON e atualiza com o restante dos dados
    const clienteAtualizado = await Cliente.findOneAndUpdate(
      { cpf: req.body.cpf }, 
      req.body, 
      { new: true }
    );

    if (!clienteAtualizado) {
      return res.status(404).json({ mensagem: "Cliente não encontrado" });
    }

    res.json(clienteAtualizado);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao atualizar cliente", erro: erro.message });
  }
});

// DELETE - Deletar cliente procurando pelos dados do JSON
router.delete("/", async (req, res) => {
  try {
    // Procura e deleta pelo CPF (ou email) informado no JSON
    const clienteDeletado = await Cliente.findOneAndDelete({ cpf: req.body.cpf });

    if (!clienteDeletado) {
      return res.status(404).json({ mensagem: "Cliente não encontrado" });
    }

    res.json({ mensagem: "Cliente deletado com sucesso!", cliente: clienteDeletado });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao deletar cliente", erro: erro.message });
  }
});
export default router;