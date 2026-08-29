import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Delete, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CORRECT_PIN = '4821';

export default function PINEntryScreen({ onBack, onConfirmed }) {
  const { t } = useTranslation('courier');
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === CORRECT_PIN) {
        setSuccess(true);
        setTimeout(() => onConfirmed?.(), 900);
      } else {
        setError(true);
        setTimeout(() => {
          setError(false);
          setPin('');
        }, 900);
      }
    }
  }, [pin, onConfirmed]);

  const press = (n) => {
    if (pin.length < 4 && !success) setPin(p => p + n);
  };
  const del = () => setPin(p => p.slice(0, -1));

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="pt-14 px-4 pb-2 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-soft flex items-center justify-center">
          <X size={20} className="text-ink" />
        </button>
        <div className="text-sm font-semibold text-ink">{t('pinScreen.title')}</div>
        <div className="w-10 h-10" />
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="w-20 h-20 rounded-full bg-brand-bg flex items-center justify-center mb-6"
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="10" width="16" height="11" rx="2" stroke="#d4a82e" strokeWidth="2"/>
            <path d="M8 10V7a4 4 0 018 0v3" stroke="#d4a82e" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>

        <h2 className="text-2xl font-bold text-ink text-center mb-2">
          {t('pinScreen.heading')}
        </h2>
        <p className="text-sm text-ink-medium text-center mb-8 max-w-[280px]">
          {t('pinScreen.subtitle')}
        </p>

        {/* PIN dots */}
        <motion.div
          animate={error ? { x: [0, -12, 12, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          {[0, 1, 2, 3].map(i => {
            const filled = i < pin.length;
            const color = success ? '#27ae60' : error ? '#eb5757' : '#f5ca49';
            return (
              <motion.div
                key={i}
                animate={{
                  scale: filled ? 1 : 0.75,
                  background: filled ? color : '#eee',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="w-4 h-4 rounded-full"
              />
            );
          })}
        </motion.div>

        {/* Error message */}
        <div className="h-5 mb-2">
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-state-error font-semibold"
              >
                {t('pinScreen.wrongCode')}
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-state-success font-semibold flex items-center gap-1"
              >
                <Check size={12} />
                {t('pinScreen.codeAccepted')}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Numpad */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-[280px]">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <NumButton key={n} onClick={() => press(String(n))} disabled={success}>
              {n}
            </NumButton>
          ))}
          <div />
          <NumButton onClick={() => press('0')} disabled={success}>0</NumButton>
          <NumButton onClick={del} disabled={success} muted>
            <Delete size={20} />
          </NumButton>
        </div>

        {/* Demo hint */}
        <div className="mt-6 text-[11px] text-ink-light">
          {t('pinScreen.demoHint')} <span className="font-mono font-semibold">4821</span>
        </div>
      </div>
    </div>
  );
}

function NumButton({ children, onClick, disabled, muted }) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      disabled={disabled}
      className={`h-16 rounded-2xl text-2xl font-semibold transition-colors ${
        muted
          ? 'bg-transparent text-ink-medium hover:bg-surface-soft'
          : 'bg-surface-soft text-ink hover:bg-brand-bg'
      } disabled:opacity-40`}
    >
      {children}
    </motion.button>
  );
}
