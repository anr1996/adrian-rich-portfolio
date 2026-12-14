const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatMonthYear(isoDate: string): string {
  const [year, month] = isoDate.split('-').map(Number)
  return monthYear.format(new Date(Date.UTC(year, month - 1, 1)))
}

export function formatDateRange(start: string, end: string | null): string {
  const endText = end ? formatMonthYear(end) : 'Present'
  return `${formatMonthYear(start)} - ${endText}`
}


