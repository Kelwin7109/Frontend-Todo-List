import { CalendarCheck, Flame, Percent, Timer } from 'lucide-react'
import { Card } from '../components/Card'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
import { useAnalytics } from '../hooks/useAnalytics'
import styles from '../styles/pages/AnalyticsPage.module.css'

const WINDOW_DAYS = 7
const WEEKDAY_FORMATTER = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
const PRIORITY_ORDER = [
  ['urgent', 'urgente'],
  ['high', 'alta'],
  ['medium', 'media'],
  ['low', 'baixa'],
]

function AnalyticsPage() {
  const { data, loading, error, reload } = useAnalytics(WINDOW_DAYS)
  const completionRate = data?.taxaConclusao ?? 0
  const completedInWindow = data?.concluidasNaJanela ?? 0
  const perDay = (data?.concluidasPorDia ?? []).map(({ dia, quantidade }) => ({
    key: dia,
    label: WEEKDAY_FORMATTER.format(new Date(`${dia}T00:00:00`)),
    count: quantidade,
  }))
  const maxPerDay = Math.max(1, ...perDay.map((day) => day.count))
  const perPriority = PRIORITY_ORDER.map(([priority, apiPriority]) => ({
    priority,
    count: data?.pendentesPorPrioridade?.[apiPriority] ?? 0,
  }))
  const maxPerPriority = Math.max(1, ...perPriority.map((item) => item.count))
  const averageCompletionDays = data?.tempoMedioConclusaoDias
  const completedOnTime = data?.percentualNoPrazo

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>Analytics</h1>
        <p className={styles.subtitle}>Sua produtividade em números.</p>
      </div>

      <PageStateBoundary
        loading={loading}
        error={error}
        onRetry={reload}
        loadingMessage="Calculando suas estatísticas..."
      >
        <div className={styles.stats}>
          <StatCard
            icon={Percent}
            label="Taxa de conclusão"
            value={`${completionRate}%`}
            tone="primary"
          />
        <StatCard
          icon={Timer}
          label="Tempo médio para concluir"
          value={averageCompletionDays == null ? '—' : `${averageCompletionDays.toLocaleString('pt-BR')} dias`}
        />
        <StatCard
          icon={CalendarCheck}
          label="Concluídas no prazo"
          value={completedOnTime == null ? '—' : `${completedOnTime}%`}
          tone="primary"
        />
          <StatCard
            icon={Flame}
            label="Concluídas em 7 dias"
            value={completedInWindow}
            tone="success"
          />
        </div>

        <Card className={styles.card}>
          <h2 className={styles.cardTitle}>Concluídas por dia</h2>
          <div
            className={styles.chart}
            role="img"
            aria-label="Gráfico de tarefas concluídas nos últimos 7 dias"
          >
            {perDay.map((day) => (
              <div key={day.key} className={styles.column}>
                <span className={styles.columnValue}>
                  {day.count > 0 ? day.count : ''}
                </span>
                <div
                  className={styles.bar}
                  style={{ height: `${(day.count / maxPerDay) * 100}%` }}
                />
                <span className={styles.columnLabel}>{day.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className={styles.card}>
  <h2 className={styles.cardTitle}>Pendentes por prioridade</h2>
  <div className={styles.priorityLines}>
    {perPriority.map(({ priority, count }) => (
      <div key={priority} className={styles.priorityLine}>
        <div className={styles.badgeWrapper}>
          <PriorityBadge priority={priority} />
        </div>
        <div className={styles.track}>
          <div
            className={styles.trackBar}
            style={{ width: `${(count / maxPerPriority) * 100}%` }}
          />
        </div>
        <span className={styles.lineQuantity}>{count}</span>
      </div>
    ))}
  </div>
</Card>
      </PageStateBoundary>
    </div>
  )
}

export { AnalyticsPage }
