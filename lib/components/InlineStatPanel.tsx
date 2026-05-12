'use client';

import React from 'react';
import { StatBlock } from '../types';

interface Props {
  stat: StatBlock;
  side?: 'left' | 'right';
}

export default function InlineStatPanel({ stat, side = 'right' }: Props) {
  const floatClass = side === 'right' ? 'float-right ml-6' : 'float-left mr-6';
  return (
    <div
      className={`${floatClass} mb-4 w-56 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-4 shadow-sm`}
    >
      <div className="text-3xl font-bold text-amber-900 font-serif leading-tight">
        {stat.value}
      </div>
      <div className="text-sm font-semibold text-amber-800 mt-1 uppercase tracking-wide">
        {stat.label}
      </div>
      <p className="text-xs text-amber-700 mt-2 leading-relaxed">
        {stat.description}
      </p>
    </div>
  );
}
