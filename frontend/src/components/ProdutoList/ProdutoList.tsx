import Button from "../Button/Button.tsx";
import styles from "./ProdutoList.module.css";

type ProdutoListProps = {
  produtos: any[];
  loading: boolean;
  onEdit: (produto: any) => void;
  onDelete: (produto: any) => void;
};

function formatarValor(valor: number) {
  return valor?.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function ProdutoList({
  produtos,
  loading,
  onEdit,
  onDelete,
}: ProdutoListProps) {
  return (
    <div className="card">
      <h2 className="card-title">Produtos cadastrados</h2>
      {loading ? (
        <p className="empty-state">Carregando...</p>
      ) : produtos.length === 0 ? (
        <p className="empty-state">Nenhum produto cadastrado ainda.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nome do produto</th>
                <th>Valor</th>
                <th className={styles.colActions}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto._id}>
                  <td>{produto.nome_produto}</td>
                  <td>{formatarValor(produto.valor)}</td>
                  <td>
                    <div className="row-actions">
                      <Button variant="ghost" onClick={() => onEdit(produto)}>
                        Editar
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => onDelete(produto)}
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
