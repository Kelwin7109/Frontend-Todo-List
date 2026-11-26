import { BarChart3, CheckSquare, Home, LogOut } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/components/Sidebar.module.css'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Painel', icon: Home },
  { path: '/tasks', label: 'Tarefas', icon: CheckSquare },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
]

function Sidebar() {
  const { logout } = useAuth()

  function handleLogout() {
    logout()
  }

  return (
    <nav className={styles.nav} aria-label="Navegação principal">
      <Link to="/" className={styles.brand}>
        ToDo List
      </Link>

      <ul className={styles.list}>
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <li key={path}>
            <NavLink
              to={path}
              end
              className={({ isActive }) =>
                `${styles.item} ${isActive ? styles.active : ''}`
              }
            >
              <Icon size={20} aria-hidden="true" />
              <span className={styles.itemLabel}>{label}</span>
            </NavLink>
          </li>
        ))}

        <li>
          <button type="button" onClick={handleLogout} className={styles.item}>
            <LogOut size={20} aria-hidden="true" />
            <span className={styles.itemLabel}>Sair</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}

export { Sidebar }