import { useEffect, useState } from "react";
import api from "../../api.js";
import ClienteForm from "../../components/ClienteForm/ClienteForm.tsx";
import ClienteList from "../../components/ClienteList/ClienteList.tsx";

export default function Clientes() {
  const [clientes, setClientes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingCliente, setEditingCliente] = useState<any | null>(null);
  const [status, setStatus] = useState<{ tipo: "error" | "success"; texto: string } | null>(null);

  async function carregarClientes() {
    setLoading(true);
    try {
      const { data } = await api.get("/clientes");
      setClientes(data);
    } catch (erro: any) {
      setStatus({ tipo: "error", texto: "Não foi possível carregar os clientes. Verifique se o backend está rodando." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  async function handleSave(dados: any) {
    setSaving(true);
    setStatus(null);
    try {
      if (editingCliente) {
        await api.put("/clientes", dados);
        setStatus({ tipo: "success", texto: "Cliente atualizado com sucesso." });
      } else {
        await api.post("/clientes", dados);
        setStatus({ tipo: "success", texto: "Cliente cadastrado com sucesso." });
      }
      setEditingCliente(null);
      await carregarClientes();
    } catch (erro: any) {
      setStatus({
        tipo: "error",
        texto: erro?.response?.data?.mensagem || "Erro ao salvar cliente.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cliente: any) {
    const confirmar = window.confirm(`Excluir o cliente "${cliente.nome}"?`);
    if (!confirmar) return;

    try {
      await api.delete("/clientes", { data: { cpf: cliente.cpf } });
      setStatus({ tipo: "success", texto: "Cliente excluído com sucesso." });
      if (editingCliente?._id === cliente._id) setEditingCliente(null);
      await carregarClientes();
    } catch (erro: any) {
      setStatus({
        tipo: "error",
        texto: erro?.response?.data?.mensagem || "Erro ao excluir cliente.",
      });
    }
  }

  return (
    <div>
      <h1 className="page-title">Clientes</h1>
      <p className="page-subtitle">Cadastre, edite e remova clientes do sistema.</p>

      {status && (
        <div className={`status-msg ${status.tipo}`}>{status.texto}</div>
      )}

      <ClienteForm
        editingCliente={editingCliente}
        onSave={handleSave}
        onCancelEdit={() => setEditingCliente(null)}
        saving={saving}
      />

      <ClienteList
        clientes={clientes}
        loading={loading}
        onEdit={setEditingCliente}
        onDelete={handleDelete}
      />
    </div>
  );
}
