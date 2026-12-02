import { VolumeUnit } from '../types';

export const VOLUME_UNITS: VolumeUnit[] = ['mm³', 'cm³', 'dm³', 'm³', 'ml', 'l'];

// Factor to convert a unit into cm³ (which equals ml)
export const UNIT_TO_CM3: Record<VolumeUnit, number> = {
  'mm³': 0.001,
  'cm³': 1,
  ml: 1,
  'dm³': 1000,
  l: 1000,
  'm³': 1_000_000,
};

export function isVolumeUnit(u: string): u is VolumeUnit {
  return (VOLUME_UNITS as string[]).includes(u);
}

export function toCm3(value: number, unit: VolumeUnit): number {
  return value * UNIT_TO_CM3[unit];
}

export function convertVolume(
  value: number,
  from: VolumeUnit,
  to: VolumeUnit,
): number {
  const cm3 = toCm3(value, from);
  const res = cm3 / UNIT_TO_CM3[to];
  // Avoid floating point noise like 1.9999999999999998
  return Math.round(res * 1e9) / 1e9;
}

export function parseStudentNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function checkVolumeAnswer(params: {
  studentValue: number;
  studentUnit: string;
  expectedValue: number;
  expectedUnit: string;
  strictUnit: boolean;
}): {
  correct: boolean;
  equivalentDifferentUnit: boolean;
} {
  const { studentValue, studentUnit, expectedValue, expectedUnit, strictUnit } =
    params;

  if (isVolumeUnit(expectedUnit) && isVolumeUnit(studentUnit)) {
    const studentCm3 = toCm3(studentValue, studentUnit);
    const expectedCm3 = toCm3(expectedValue, expectedUnit);
    const tol = Math.max(1e-5, Math.abs(expectedCm3) * 1e-6);
    const valueMatches = Math.abs(studentCm3 - expectedCm3) <= tol;

    if (!valueMatches) {
      return { correct: false, equivalentDifferentUnit: false };
    }
    if (strictUnit && studentUnit !== expectedUnit) {
      return { correct: false, equivalentDifferentUnit: true };
    }
    return { correct: true, equivalentDifferentUnit: false };
  }

  // Non-volume unit (e.g. count, min, days, cm)
  const tol = Math.max(1e-5, Math.abs(expectedValue) * 1e-6);
  const numMatch = Math.abs(studentValue - expectedValue) <= tol;
  const unitMatch =
    !expectedUnit ||
    expectedUnit === 'count' ||
    studentUnit === expectedUnit;
  return { correct: numMatch && unitMatch, equivalentDifferentUnit: false };
}

export function formatNumber(n: number): string {
  const rounded = Math.round(n * 1e6) / 1e6;
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
