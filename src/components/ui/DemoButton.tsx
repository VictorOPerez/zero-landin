'use client';

import { useState } from 'react';
import DemoModal from './DemoModal';

interface DemoButtonProps {
  label: string;
}

export default function DemoButton({ label }: DemoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.16)',
          color: '#f4f4fb',
          backdropFilter: 'blur(8px)',
        }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: '#22d3ff' }}
          aria-hidden="true"
        />
        {label}
      </button>
      <DemoModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
