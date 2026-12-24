/**
 * Pure Excel coordinate & range addressing helpers (1-based column indices).
 */

export function columnNumberToLetter(columnNumber: number): string {
  if (!Number.isInteger(columnNumber) || columnNumber < 1) {
    throw new RangeError(`Column number must be a positive integer. Received: ${columnNumber}`);
  }

  let result = '';
  let current = columnNumber;

  while (current > 0) {
    const remainder = (current - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    current = Math.floor((current - 1) / 26);
  }

  return result;
}

export function columnLetterToNumber(columnLetter: string): number {
  const normalized = columnLetter.trim().toUpperCase();
  if (!/^[A-Z]+$/.test(normalized)) {
    throw new RangeError(`Invalid Excel column letter: "${columnLetter}"`);
  }

  let result = 0;
  for (let i = 0; i < normalized.length; i++) {
    result = result * 26 + (normalized.charCodeAt(i) - 64);
  }
  return result;
}

export function cellAddress(column: number, row: number): string {
  return `${columnNumberToLetter(column)}${row}`;
}

export function rangeAddress(
  startCol: number,
  startRow: number,
  endCol: number,
  endRow: number,
): string {
  return `${cellAddress(startCol, startRow)}:${cellAddress(endCol, endRow)}`;
}
