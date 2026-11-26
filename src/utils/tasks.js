// Formatador de datas em português do Brasil: dia com 2 dígitos + mês
// abreviado (ex.: "05 de jan."). Criado uma vez só (fora das funções) porque
// `Intl.DateTimeFormat` é relativamente "caro" de construir.
const DATE_FORMATTER = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
})

/**
 * `dueDate` é `YYYY-MM-DD` (sem hora) — criar a data direto com `new
 * Date('YYYY-MM-DD')` interpreta como UTC meia-noite, que pode exibir o dia
 * ANTERIOR em fusos negativos (ex.: Brasil). Somar o horário local evita
 * esse desvio de 1 dia.
 */

function formatDate(dueDate) {
  if (!dueDate) return ''
  return DATE_FORMATTER.format(new Date(`${dueDate}T00:00:00`))
}

/**
 * Uma tarefa está atrasada quando NÃO está concluída, TEM prazo e esse prazo
 * é anterior a hoje.*/

function isOverdue(task) {
  // Concluída ou sem prazo nunca é "atrasada".
  if (task.status === 'completed' || !task.dueDate) return false
  const today = new Date()
  // Zera hora/minuto/segundo: compara só o DIA (uma tarefa que vence hoje
  // ainda não conta como atrasada).
  today.setHours(0, 0, 0, 0)
  return new Date(`${task.dueDate}T00:00:00`) < today
}

export { formatDate, isOverdue }