import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { useCreateTask } from '../hooks/useCreateTask'
import { useUpdateTask } from '../hooks/useUpdateTask'

import { Button } from './Button'
import { Input } from './Input'
import { Select } from './Select'
import styles from '../styles/components/TaskForm.module.css'

const schema = z.object({
  title: z.string().min(1, 'Informe o título da tarefa.'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  dueDate: z.string().optional(),
})

function TaskForm({ taskToEdit, onSave, onCancel }) {
  const [generalError, setGeneralError] = useState(null)
  const isEditing = !!taskToEdit
  const baseId = useId()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: taskToEdit?.title ?? '',
      priority: taskToEdit?.priority ?? 'medium',
      dueDate: taskToEdit?.dueDate ?? '',
    },
  })

  const { createTask } = useCreateTask()
  const { updateTask } = useUpdateTask()

  async function onSubmit(data) {
    setGeneralError(null)
    const payload = { ...data, dueDate: data.dueDate || null }

    try {
      if (isEditing) {
        await updateTask(taskToEdit.id, payload)
      } else {
        await createTask(payload)
        reset()
      }
      onSave?.()
    } catch (err) {
      setGeneralError(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <Input
        label="Título"
        id={`${baseId}-title`}
        placeholder="O que você precisa fazer?"
        error={errors.title?.message}
        {...register('title')}
      />

      <div className={styles.row}>
        <Select
          label="Prioridade"
          id={`${baseId}-priority`}
          {...register('priority')}
        >
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
          <option value="urgent">Urgente</option>
        </Select>

        <Input
          label="Prazo (opcional)"
          id={`${baseId}-dueDate`}
          type="date"
          {...register('dueDate')}
        />
      </div>

      {generalError ? (
        <p role="alert" className={styles.generalError}>
          {generalError}
        </p>
      ) : null}

      <div className={styles.actions}>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        ) : null}

        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting
            ? 'Salvando...'
            : isEditing
            ? 'Salvar alterações'
            : '+ Adicionar tarefa'}
        </Button>
      </div>
    </form>
  )
}

export { TaskForm }