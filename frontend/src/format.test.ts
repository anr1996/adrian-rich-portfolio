import { describe, expect, it } from 'vitest'
import { formatDateRange, formatMonthYear } from './format.ts'

describe('formatMonthYear', () => {
  it('formats an ISO date as short month and year', () => {
    expect(formatMonthYear('2026-05-11')).toBe('May 2026')
  })

  it('keeps the first day of a month in that month', () => {
    expect(formatMonthYear('2027-01-01')).toBe('Jan 2027')
  })
})

  describe('formatDateRange', () => {
    it('joins the start and end dates', () => {
      expect(formatDateRange('2025-03-01', '2026-06-29')).toBe('Mar 2025 - Jun 2026')
    })

    it('uses Present when there is no end date', () => {
      expect(formatDateRange('2022-10-01', null)).toBe('Oct 2022 - Present')
    })
})
