import { useEffect, useState } from "react";
import Button from "../Button/Button.tsx";
import styles from "./ClienteForm.module.css";

const emptyForm = { nome: "", cpf: "", email: "" };

type ClienteFormProps = {
  editingCliente: any | null;
  onSave: (dados: any) => Promise<void>;
  onCancelEdit: () => void;
  saving: boolean;
};

export default function ClienteForm({
  editingCliente,
  onSave,
  onCancelEdit,
  saving,
}: ClienteFormProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingCliente) {
      setForm({
        nome: editingCliente.nome || "",
        cpf: editingCliente.cpf || "",
        email: editingCliente.email || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingCliente]);

  function handleChange(campo: string, valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave(form);
    if (!editingCliente) setForm(emptyForm);
  }

  const isEditing = Boolean(editingCliente);

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="card-title">
        {isEditing ? "Editar cliente" : "Novo cliente"}
      </h2>
      {isEditing && (
        <p className={styles.hint}>
          O CPF identifica o cliente e não pode ser alterado aqui.
        </p>
      )}
      <div className="field-row">
        <div className="field">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            required
            value={form.nome}
            onChange={(e) => handleChange("nome", e.target.value)}
            placeholder="Nome completo"
          />
        </div>
        <div className="field">
          <label htmlFor="cpf">CPF</label>
          <input
            id="cpf"
            required
            disabled={isEditing}
            value={form.cpf}
            onChange={(e) => handleChange("cpf", e.target.value)}
            placeholder="000.000.000-00"
          />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="nome@exemplo.com"
          />
        </div>
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={saving}>
          {isEditing ? "Salvar alterações" : "Cadastrar cliente"}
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
