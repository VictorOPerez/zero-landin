'use client';

import { useEffect, useRef } from 'react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) return;
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      className="m-auto rounded-2xl p-0 max-w-md w-full"
      style={{
        background: '#0b0f24',
        border: '1px solid rgba(255,255,255,0.12)',
        color: '#f4f4fb',
        backdropFilter: 'blur(20px)',
      }}
      aria-label="Agendar demo de Zero"
    >
      <style>{`
        ::backdrop {
          background: rgba(0,0,0,0.75);
          backdrop-filter: blur(4px);
        }
      `}</style>

      <div className="p-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-[#5a5d7a] hover:text-[#f4f4fb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="Cerrar modal"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          ✕
        </button>

        {/* Content */}
        <div className="text-center">
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
            style={{ background: 'rgba(109,59,255,0.15)', border: '1px solid rgba(109,59,255,0.3)' }}
          >
            📅
          </div>
          <h2 className="text-xl font-semibold text-[#f4f4fb] mb-2">Agenda tu demo</h2>
          <p className="text-sm text-[#9a9cb8] mb-8 max-w-sm mx-auto">
            Reserva 20 minutos con el equipo de Zero. Te mostramos cómo Zero puede transformar tu
            atención al cliente — en vivo, con tu caso de uso.
          </p>

          {/* Cal.com embed placeholder */}
          <div
            className="rounded-xl p-6 text-center mb-6"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--line)',
            }}
          >
            <p className="text-xs text-[#5a5d7a] mb-4">
              Integración con Cal.com pendiente de configurar
            </p>
            <a
              href="mailto:demo@navapex.com?subject=Demo%20Zero"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-px"
              style={{
                background: 'var(--grad)',
                boxShadow: '0 0 0 1px rgba(109,59,255,0.35), 0 8px 24px -8px rgba(34,211,255,0.4)',
              }}
            >
              Escribirnos por email →
            </a>
          </div>

          <p className="text-xs text-[#5a5d7a]">
            O escríbenos a{' '}
            <a
              href="mailto:demo@navapex.com"
              className="text-[#22d3ff] hover:underline"
            >
              demo@navapex.com
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
