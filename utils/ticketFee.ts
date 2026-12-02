/**
 * Public ticket fee shown on the pricing page.
 *
 * Fee = min(€5, percentage of the ticket price + fixed amount).
 * A free event (price <= 0) costs nothing.
 *
 * Standard rate (Free, Creator, Event Pass): 3% + €0.70, capped at €5.
 * Pro rate (Organizer Pro, Venue & Studio): 2% + €0.50, capped at €5.
 */
export const STANDARD_RATE = 0.03
export const STANDARD_FIXED = 0.7
export const PRO_RATE = 0.02
export const PRO_FIXED = 0.5
export const FEE_CAP = 5
export const PRO_MONTHLY_PRICE = 19

export interface TicketQuote {
  price: number
  freeEvent: boolean
  invalid: boolean
  standard: number
  pro: number
  saved: number
}

export interface BreakEven {
  tickets: number
  sales: number
}

export function parseTicketPrice(raw: string): number | null {
  const trimmed = raw.trim().replace(',', '.')
  if (trimmed === '') return 0
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null
  const value = Number(trimmed)
  if (!Number.isFinite(value)) return null
  return value
}

export function ticketFee(
  price: number,
  rate: number,
  fixed: number,
  cap = FEE_CAP
): number {
  if (!Number.isFinite(price) || price <= 0) return 0
  const rawCents = Math.round(price * rate * 100) + Math.round(fixed * 100)
  const capCents = Math.round(cap * 100)
  return Math.min(capCents, Math.max(0, rawCents)) / 100
}

export function quoteTicket(raw: string): TicketQuote {
  const parsed = parseTicketPrice(raw)
  if (parsed === null) {
    return {
      price: 0,
      freeEvent: false,
      invalid: true,
      standard: 0,
      pro: 0,
      saved: 0,
    }
  }
  const standard = ticketFee(parsed, STANDARD_RATE, STANDARD_FIXED)
  const pro = ticketFee(parsed, PRO_RATE, PRO_FIXED)
  return {
    price: parsed,
    freeEvent: parsed <= 0,
    invalid: false,
    standard,
    pro,
    saved: Math.round((standard - pro) * 100) / 100,
  }
}

export function breakEven(quote: TicketQuote): BreakEven | null {
  if (quote.invalid || quote.freeEvent || quote.saved <= 0) return null
  const tickets = PRO_MONTHLY_PRICE / quote.saved
  return { tickets, sales: tickets * quote.price }
}

export function percentOf(price: number, rate: number): number {
  if (!Number.isFinite(price) || price <= 0) return 0
  return Math.round(price * rate * 100) / 100
}

export function formatEuro(amount: number): string {
  return '€' + amount.toFixed(2)
}

export function formatEuroGrouped(amount: number): string {
  const rounded = Math.round(amount)
  return '€' + rounded.toLocaleString('en-GB')
}
