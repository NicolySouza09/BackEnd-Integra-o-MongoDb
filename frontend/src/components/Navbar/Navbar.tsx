import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>Painel</div>
      <div className={styles.links}>
        <NavLink
          to="/clientes"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.linkActive}` : styles.link
          }
        >
          Clientes
        </NavLink>
        <NavLink
          to="/produtos"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.linkActive}` : styles.link
          }
        >
          Produtos
        </NavLink>
      </div>
    </nav>
  );
}
