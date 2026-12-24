/**
 * Official OOXML (Excel) theme color & HSL tint utilities.
 * Produces exact ARGB hex strings matching Excel's rendering engine.
 */

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    switch (max) {
      case rn:
        h = (gn - bn) / delta + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h /= 6;
  }

  return [h, s, l];
}

function hueToRgb(p: number, q: number, t: number): number {
  let tn = t;
  if (tn < 0) tn += 1;
  if (tn > 1) tn -= 1;
  if (tn < 1 / 6) return p + (q - p) * 6 * tn;
  if (tn < 1 / 2) return q;
  if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
  return p;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return [
    Math.round(hueToRgb(p, q, h + 1 / 3) * 255),
    Math.round(hueToRgb(p, q, h) * 255),
    Math.round(hueToRgb(p, q, h - 1 / 3) * 255),
  ];
}

/**
 * Applies Excel's OOXML luminance tint to a base RGB hex color (e.g. "5B9BD5")
 * and returns an 8-digit ARGB hex string (e.g. "FF9BC2E6").
 */
export function applyExcelTint(hexRgb: string, tint: number): string {
  const clean = hexRgb.replace(/^#/, '').replace(/^FF/i, '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);

  const [h, s, l] = rgbToHsl(r, g, b);
  const tintedL =
    tint < 0
      ? clamp(l * (1 + tint))
      : clamp(l * (1 - tint) + (1 - (1 - tint)));

  const [nr, ng, nb] = hslToRgb(h, s, tintedL);
  const toHex = (n: number) => n.toString(16).toUpperCase().padStart(2, '0');
  return `FF${toHex(nr)}${toHex(ng)}${toHex(nb)}`;
}

export function argb(hexRgb: string): string {
  const clean = hexRgb.replace(/^#/, '').toUpperCase();
  return clean.length === 8 ? clean : `FF${clean}`;
}

/**
 * Office 2013+ Theme Palette (used by CONTROLO GERAL & RELATÓRIO MENSAL).
 */
export const OFFICE_THEME_2013 = {
  lt1: 'FFFFFF',
  dk1: '000000',
  lt2: 'E7E6E6',
  dk2: '44546A',
  accent1: '5B9BD5',
  accent2: 'ED7D31',
  accent3: 'A5A5A5',
  accent4: 'FFC000',
  accent5: '4472C4',
  accent6: '70AD47',
} as const;
