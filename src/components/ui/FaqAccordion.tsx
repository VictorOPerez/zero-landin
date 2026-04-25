'use client';

import { useState } from 'react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <dl className="flex flex-col gap-2">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const id = `faq-answer-${i}`;

        return (
          <div
            key={i}
            className="rounded-2xl overflow-hidden transition-all duration-200"
            style={{
              background: isOpen ? 'rgba(109,59,255,0.08)' : 'rgba(255,255,255,0.04)',
              border: isOpen ? '1px solid rgba(109,59,255,0.3)' : '1px solid var(--line-strong)',
            }}
          >
            <dt>
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset"
                aria-expanded={isOpen}
                aria-controls={id}
              >
                <span className="text-sm font-medium text-[#f4f4fb]">{item.q}</span>
                <span
                  className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 text-sm"
                  style={{
                    background: isOpen ? 'rgba(109,59,255,0.3)' : 'rgba(255,255,255,0.07)',
                    color: isOpen ? '#22d3ff' : '#5a5d7a',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </dt>
            <dd
              id={id}
              role="region"
              className="overflow-hidden transition-all duration-300"
              style={{
                maxHeight: isOpen ? '500px' : '0px',
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p className="px-6 pb-5 text-sm text-[#9a9cb8] leading-relaxed">{item.a}</p>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
