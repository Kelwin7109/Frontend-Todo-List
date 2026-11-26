import { AlertTriangle, Calendar, CheckCircle2, ClipboardList, Clock, PartyPopper } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useSummary } from '../hooks/useSummary'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/DashboardPage.module.css'
import { formatDate, isOverdue } from '../utils/tasks'

const MAX_UPCOMING_TASKS = 5

function DashboardPage() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const summary = useSummary()
    const upcoming = useTasks({ status: 'pending', sortBy: 'dueDate', limit: MAX_UPCOMING_TASKS })
    const loading = summary.loading || upcoming.loading
    const error = summary.error || upcoming.error
    const onRetry = () => {
        summary.reload()
        upcoming.reload()
    }

    const firstName = user?.name?.split(' ')[0] ?? ''
    const numbers = summary.data ?? { total: 0, pending: 0, completed: 0, overdue: 0 }
    const upcomingTasks = upcoming.data ?? []

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Olá, {firstName}!</h1>
                <p className={styles.subtitle}>
                    Aqui está um resumo das suas tarefas.
                </p>
            </div>

            <PageStateBoundary
                loading={loading}
                error={error}
                onRetry={onRetry}
                loadingMessage="Carregando seu painel..."
            >
                <div className={styles.stats}>
                    <StatCard
                        icon={ClipboardList}
                        label="Total"
                        value={numbers.total}
                    />
                    <StatCard
                        icon={Clock}
                        label="Pendentes"
                        value={numbers.pendentes}
                        tone="primary"
                    />
                    <StatCard
                        icon={CheckCircle2}
                        label="Concluídas"
                        value={numbers.concluidas}
                        tone="success"
                    />
                    <StatCard
                        icon={AlertTriangle}
                        label="Atrasadas"
                        value={numbers.atrasadas}
                        tone="danger"
                    />
                </div>

                <Card className={styles.upcomingCard}>
                    <div className={styles.upcomingHeader}>
                        <h2 className={styles.upcomingTitle}>Próximas tarefas</h2>
                        <Link to="/tasks" className={styles.viewAll}>
                            Ver todas
                        </Link>
                    </div>

                    {upcomingTasks.length > 0 ? (
                        <ul className={styles.upcomingList}>
                            {upcomingTasks.map((task) => (
                                <li key={task.id} className={styles.upcomingItem}>
                                    <PriorityBadge priority={task.priority} />
                                    <span className={styles.upcomingTaskTitle}>
                                        {task.title}
                                    </span>
                                    {task.dueDate ? (
                                        <span
                                            className={`${styles.upcomingDueDate} ${isOverdue(task) ? styles.upcomingDueDateOverdue : ''
                                                }`}
                                        >
                                            {isOverdue(task) ? (
                                                <AlertTriangle size={14} aria-hidden="true" />
                                            ) : (
                                                <Calendar size={14} aria-hidden="true" />
                                            )}
                                            {formatDate(task.dueDate)}
                                        </span>
                                    ) : null}
                                </li>
                            ))}
                        </ul>
                    ) : numbers.total === 0 ? (
                        <EmptyState
                            icon={ClipboardList}
                            title="Você ainda não tem tarefas"
                            description="Crie a primeira para começar a organizar seu dia."
                            actionLabel="Criar tarefa"
                            onAction={() => navigate('/tasks')}
                            titleAs="h3"
                        />
                    ) : (
                        <EmptyState
                            icon={PartyPopper}
                            title="Tudo em dia!"
                            description="Nenhuma tarefa pendente no momento."
                            titleAs="h3"
                        />
                    )}
                </Card>
            </PageStateBoundary>
        </div>
    )
}

export { DashboardPage }
