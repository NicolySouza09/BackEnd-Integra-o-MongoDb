import Button from "../Button/Button.tsx";
import styles from "./ClienteList.module.css";

type ClienteListProps = {
  clientes: any[];
  loading: boolean;
  onEdit: (cliente: any) => void;
  onDelete: (cliente: any) => void;
};

export default function ClienteList({
  clientes,
  loading,
  onEdit,
  onDelete,
}: ClienteListProps) {
  return (
    <div className="card">
      <h2 className="card-title">Clientes cadastrados</h2>
      {loading ? (
        <p className="empty-state">Carregando...</p>
      ) : clientes.length === 0 ? (
        <p className="empty-state">Nenhum cliente cadastrado ainda.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>CPF</th>
                <th>E-mail</th>
                <th className={styles.colActions}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente._id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.cpf}</td>
                  <td>{cliente.email}</td>
                  <td>
                    <div className="row-actions">
                      <Button variant="ghost" onClick={() => onEdit(cliente)}>
                        Editar
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => onDelete(cliente)}
                      >
                        Excluir
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
