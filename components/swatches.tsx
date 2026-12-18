'use client';

import { useState, type CSSProperties } from 'react';

export function PastelSwatches({ swatches }: { swatches: string[][] }) {
  const [selected, setSelected] = useState<string | null>(null);

  return <ul className="swatches">{swatches.map(([name, color]) => <li key={name}>
    <button type="button" aria-pressed={selected === name} onClick={() => setSelected(selected === name ? null : name)}>
      <span aria-hidden="true" style={{ '--swatch': color } as CSSProperties}/>{name}
    </button>
  </li>)}</ul>;
}
