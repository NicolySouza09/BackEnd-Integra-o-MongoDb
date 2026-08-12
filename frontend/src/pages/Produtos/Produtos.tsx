import { useEffect, useState } from "react";
import api from "../../api.js";
import ProdutoForm from "../../components/ProdutoForm/ProdutoForm.tsx";
import ProdutoList from "../../components/ProdutoList/ProdutoList.tsx";

export default function Produtos() {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingProduto, setEditingProduto] = useState<any | null>(null);
  const [status, setStatus] = useState<{ tipo: "error" | "success"; texto: string } | null>(null);

  async function carregarProdutos() {
    setLoading(true);
    try {
      const { data } = await api.get("/produtos");
      setProdutos(data);
    } catch (erro: any) {
      setStatus({ tipo: "error", texto: "Não foi possível carregar os produtos. Verifique se o backend está rodando." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function handleSave(dados: any) {
    setSaving(true);
    setStatus(null);
    try {
      if (editingProduto) {
        await api.put("/produtos", dados);
        setStatus({ tipo: "success", texto: "Produto atualizado com sucesso." });
      } else {
        await api.post("/produtos", dados);
        setStatus({ tipo: "success", texto: "Produto cadastrado com sucesso." });
      }
      setEditingProduto(null);
      await carregarProdutos();
    } catch (erro: any) {
      setStatus({
        tipo: "error",
        texto: erro?.response?.data?.mensagem || "Erro ao salvar produto.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(produto: any) {
    const confirmar = window.confirm(`Excluir o produto "${produto.nome_produto}"?`);
    if (!confirmar) return;

    try {
      await api.delete("/produtos", { data: { nome_produto: produto.nome_produto } });
      setStatus({ tipo: "success", texto: "Produto excluído com sucesso." });
      if (editingProduto?._id === produto._id) setEditingProduto(null);
      await carregarProdutos();
    } catch (erro: any) {
      setStatus({
        tipo: "error",
        texto: erro?.response?.data?.mensagem || "Erro ao excluir produto.",
      });
    }
  }

  return (
    <div>
      <h1 className="page-title">Produtos</h1>
      <p className="page-subtitle">Cadastre, edite e remova produtos do catálogo.</p>

      {status && (
        <div className={`status-msg ${status.tipo}`}>{status.texto}</div>
      )}

      <ProdutoForm
        editingProduto={editingProduto}
        onSave={handleSave}
        onCancelEdit={() => setEditingProduto(null)}
        saving={saving}
      />

      <ProdutoList
        produtos={produtos}
        loading={loading}
        onEdit={setEditingProduto}
        onDelete={handleDelete}
      />
    </div>
  );
}
