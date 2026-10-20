'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function AirflowCalculator() {
  const [length, setLength] = useState('4');
  const [width, setWidth] = useState('3');
  const [height, setHeight] = useState('3');
  const [ach, setAch] = useState('6');
  const [result, setResult] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  function calc(e: React.FormEvent) {
    e.preventDefault();
    setIsCalculating(true);
    setTimeout(() => {
      const values = [length, width, height, ach].map(Number);
      setResult(
        values.every((v) => v > 0 && Number.isFinite(v))
          ? Math.round(values[0] * values[1] * values[2] * values[3] * 0.588577)
          : null
      );
      setIsCalculating(false);
    }, 600);
  }

  return (
    <form
      className="contact-form bg-surface-container-low rounded-xl p-6 border border-surface-container-high space-y-4"
      onSubmit={calc}
    >
      <div className="grid grid-cols-2 gap-4">
        {[
          ['Room length (m)', length, setLength],
          ['Room width (m)', width, setWidth],
          ['Room height (m)', height, setHeight],
          ['Air changes/hour', ach, setAch],
        ].map(([label, value, setter]) => (
          <label key={label as string} className="text-xs font-body-sm text-tertiary">
            {label as string}
            <input
              required
              type="number"
              min="0.1"
              step="any"
              value={value as string}
              onChange={(e) => (setter as (v: string) => void)(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-surface-container text-on-surface border border-surface-container-high"
            />
          </label>
        ))}
      </div>
      <p className="font-label-technical text-xs text-tertiary">
        CFM ≈ room volume (m³) × air changes/hour × 0.588577
      </p>
      <button
        type="submit"
        disabled={isCalculating}
        className="btn-red w-full inline-flex items-center justify-center gap-2 py-3 disabled:opacity-75 disabled:cursor-wait"
      >
        {isCalculating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Calculating CFM Airflow...</span>
          </>
        ) : (
          <span>Calculate ventilation capacity (CFM) ↗</span>
        )}
      </button>
      {result !== null && (
        <div
          className="rounded-xl bg-surface-container p-4 text-center border border-surface-container-high"
          role="status"
        >
          <span className="font-label-metric text-xs uppercase tracking-wider text-secondary">
            ESTIMATED AIRFLOW
          </span>
          <strong className="block text-4xl text-secondary font-display-hero">
            {result} CFM
          </strong>
          <small className="text-tertiary text-xs">Illustrative estimate only</small>
        </div>
      )}
    </form>
  );
}
