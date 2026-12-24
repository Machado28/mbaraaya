export const PORTUGUESE_MONTHS: readonly string[] = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
] as const;

export function getMonthNamePt(monthNumber: number): string {
  const index = monthNumber - 1;
  if (index < 0 || index >= PORTUGUESE_MONTHS.length) {
    throw new RangeError(`Month number must be between 1 and 12. Received: ${monthNumber}`);
  }
  return PORTUGUESE_MONTHS[index];
}
