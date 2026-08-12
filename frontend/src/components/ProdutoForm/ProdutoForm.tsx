import { useEffect, useState } from "react";
import Button from "../Button/Button.tsx";
import styles from "./ProdutoForm.module.css";

const emptyForm = { nome_produto: "", valor: "" };

type ProdutoFormProps = {
  editingProduto: any | null;
  onSave: (dados: any) => Promise<void>;
  onCancelEdit: () => void;
  saving: boolean;
};

export default function ProdutoForm({
  editingProduto,
  onSave,
  onCancelEdit,
  saving,
}: ProdutoFormProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingProduto) {
      setForm({
        nome_produto: editingProduto.nome_produto || "",
        valor: String(editingProduto.valor ?? ""),
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingProduto]);

  function handleChange(campo: string, valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave({ ...form, valor: Number(form.valor) });
    if (!editingProduto) setForm(emptyForm);
  }

  const isEditing = Boolean(editingProduto);

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="card-title">
        {isEditing ? "Editar produto" : "Novo produto"}
      </h2>
      {isEditing && (
        <p className={styles.hint}>
          O nome do produto identifica o registro e não pode ser alterado aqui.
        </p>
      )}
      <div className="field-row">
        <div className="field">
          <label htmlFor="nome_produto">Nome do produto</label>
          <input
            id="nome_produto"
            required
            disabled={isEditing}
            value={form.nome_produto}
            onChange={(e) => handleChange("nome_produto", e.target.value)}
            placeholder="Ex: Teclado mecânico"
          />
        </div>
        <div className="field">
          <label htmlFor="valor">Valor (R$)</label>
          <input
            id="valor"
            type="number"
            step="0.01"
            min="0"
            required
            value={form.valor}
            onChange={(e) => handleChange("valor", e.target.value)}
            placeholder="0,00"
          />
        </div>
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={saving}>
          {isEditing ? "Salvar alterações" : "Cadastrar produto"}
        </Button>
        {isEditing && (
          <Button variant="ghost" onClick={onCancelEdit} disabled={saving}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
