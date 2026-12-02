import React from 'react';
import { VOLUME_UNITS } from '../math/units';
import { VolumeUnit } from '../types';

interface UnitInputProps {
  value: string;
  onChangeValue: (val: string) => void;
  unit: string;
  onChangeUnit?: (unit: string) => void;
  allowUnitSelector: boolean;
  fixedUnitLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  onEnter?: () => void;
  size?: 'md' | 'lg';
}

export const UnitInput: React.FC<UnitInputProps> = ({
  value,
  onChangeValue,
  unit,
  onChangeUnit,
  allowUnitSelector,
  fixedUnitLabel,
  placeholder = '?',
  disabled = false,
  onEnter,
  size = 'md',
}) => {
  const heightCls = size === 'lg' ? 'h-14 text-xl' : 'h-12 text-lg';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="text"
        inputMode="decimal"
        value={value}
        disabled={disabled}
        onChange={(e) => onChangeValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onEnter) {
            e.preventDefault();
            onEnter();
          }
        }}
        placeholder={placeholder}
        className={`${heightCls} font-math w-36 rounded-xl border-2 border-sky-200 bg-white px-4 font-bold text-slate-900 shadow-xs transition-colors focus:border-sky-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:opacity-60 dark:border-sky-800 dark:bg-slate-900 dark:text-white`}
        aria-label="Numeric answer"
      />

      {allowUnitSelector && onChangeUnit ? (
        <select
          value={unit}
          disabled={disabled}
          onChange={(e) => onChangeUnit(e.target.value as VolumeUnit)}
          className={`${heightCls} font-math cursor-pointer rounded-xl border-2 border-sky-200 bg-sky-50 px-3 font-bold text-sky-900 transition-colors focus:border-sky-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:opacity-60 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100`}
          aria-label="Unit selector"
        >
          {VOLUME_UNITS.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      ) : fixedUnitLabel ? (
        <span
          className={`${heightCls} font-math inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 px-3.5 font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200`}
        >
          {fixedUnitLabel}
        </span>
      ) : null}
    </div>
  );
};
