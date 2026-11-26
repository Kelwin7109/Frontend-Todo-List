import { AlertTriangle, Calendar, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { useUpdateTask } from '../hooks/useUpdateTask'
import { useDeleteTask } from '../hooks/useDeleteTask'
import { isOverdue, formatDate } from '../utils/tasks'

import { Button } from './Button'
import { Card } from './Card'
import { Modal } from './Modal'
import { PriorityBadge } from './PriorityBadge'
import { TaskForm } from './TaskForm'
import styles from '../styles/components/TaskCard.module.css'

function TaskCard({ task, onChange }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [error, setError] = useState(null)

  const { updateTask, loading: isToggling } = useUpdateTask(onChange)
  const { deleteTask, loading: isDeleting } = useDeleteTask(onChange)

  const isCompleted = task.status === 'completed'
  const overdue = isOverdue(task)

  async function handleToggleStatus() {
    setError(null)
    try {
      await updateTask(task.id, {
        status: isCompleted ? 'pending' : 'completed',
      })
    } catch (e) {
      setError(e.message)
    }
  }

  async function handleConfirmDelete() {
    setError(null)
    try {
      await deleteTask(task.id)
      setIsConfirmingDelete(false)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <Card className={`${styles.card} ${isCompleted ? styles.completed : ''}`}>
      <div className={styles.row}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleToggleStatus}
          disabled={isToggling}
          aria-label={isCompleted ? 'Reabrir tarefa' : 'Concluir tarefa'}
          className={styles.checkbox}
        />

        <div className={styles.info}>
          <span className={styles.title}>{task.title}</span>
          <div className={styles.meta}>
            <PriorityBadge priority={task.priority} />
            {task.dueDate ? (
              <span
                className={`${styles.dueDate} ${
                  overdue ? styles.overdue : ''
                }`}
              >
                {overdue ? (
                  <AlertTriangle size={14} aria-hidden="true" />
                ) : (
                  <Calendar size={14} aria-hidden="true" />
                )}
                {formatDate(task.dueDate)}
              </span>
            ) : null}
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            aria-label="Editar tarefa"
          >
            <Pencil size={16} aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsConfirmingDelete(true)}
            aria-label="Excluir tarefa"
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {error ? (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}

      <Modal
        open={isEditing}
        onClose={() => setIsEditing(false)}
        title="Editar tarefa"
      >
        <TaskForm
          taskToEdit={task}
          onSave={() => {
            setIsEditing(false)
            onChange?.()
          }}
          onCancel={() => setIsEditing(false)}
        />
      </Modal>

      <Modal
        open={isConfirmingDelete}
        onClose={() => setIsConfirmingDelete(false)}
        title="Excluir tarefa"
      >
        <p className={styles.confirmationText}>
          Tem certeza que deseja excluir <strong>{task.title}</strong>? Essa
          ação não pode ser desfeita.
        </p>
        <div className={styles.confirmationActions}>
          <Button
            variant="ghost"
            onClick={() => setIsConfirmingDelete(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirmDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}

export { TaskCard }