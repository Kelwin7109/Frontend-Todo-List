import { AlertTriangle } from 'lucide-react'
import { EmptyState } from './EmptyState'
import styles from '../styles/components/PageStateBoundary.module.css'

function PageStateBoundary({
  loading,
  error,
  isEmpty = false,
  onRetry,
  loadingMessage = 'Carregando...',
  emptyStateProps,
  children,
}) {
  if (loading) {
    return <p className={styles.status}>{loadingMessage}</p>
  }

  if (error) {
    return (
      <div className={styles.status} role="alert">
        <EmptyState
          icon={AlertTriangle}
          title="Algo deu errado"
          description="Não foi possível carregar os dados."
          actionLabel={onRetry ? 'Tentar novamente' : undefined}
          onAction={onRetry}
        />
      </div>
    )
  }

  if (isEmpty && emptyStateProps) {
    return (
      <div className={styles.status}>
        <EmptyState {...emptyStateProps} />
      </div>
    )
  }

  return children
}

export { PageStateBoundary }