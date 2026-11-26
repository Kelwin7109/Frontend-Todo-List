import { Search } from 'lucide-react'
import { Input } from './Input'
import { Select } from './Select'
import styles from '../styles/components/TaskFilters.module.css'

function TaskFilters({ filters, onChangeFilters }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} size={16} aria-hidden="true" />
        <Input
          placeholder="Pesquisar tarefas (mínimo 3 letras)..."
          aria-label="Pesquisar tarefas"
          value={filters.search}
          onChange={(event) =>
            onChangeFilters({ search: event.target.value })
          }
          className={styles.search}
        />
      </div>

      <div className={styles.selects}>
        <Select
          value={filters.status}
          onChange={(event) =>
            onChangeFilters({ status: event.target.value })
          }
          aria-label="Filtrar por status"
        >
          <option value="all">Todos os status</option>
          <option value="pending">Pendentes</option>
          <option value="completed">Concluídas</option>
        </Select>

        <Select
          value={filters.priority}
          onChange={(event) =>
            onChangeFilters({ priority: event.target.value })
          }
          aria-label="Filtrar por prioridade"
        >
          <option value="all">Todas as prioridades</option>
          <option value="urgent">Urgente</option>
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </Select>

        <Select
          value={filters.sortBy}
          onChange={(event) =>
            onChangeFilters({ sortBy: event.target.value })
          }
          aria-label="Ordenar por"
        >
          <option value="recent">Mais recentes</option>
          <option value="dueDate">Prazo mais próximo</option>
          <option value="priority">Prioridade</option>
        </Select>
      </div>
    </div>
  )
}

export { TaskFilters }