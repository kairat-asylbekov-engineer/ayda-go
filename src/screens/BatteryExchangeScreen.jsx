import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Battery, Check, ArrowRight, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Steps: 'opening' -> 'insert' -> 'take' -> 'verifying' -> 'done'
export default function BatteryExchangeScreen({ onBack, onDone, stationId = 'ST-01' }) {
  const { t } = useTranslation('courier');
  const [step, setStep] = useState('opening');
  const cellNumber = 3;

  useEffect(() => {
    if (step === 'opening') {
      const t = setTimeout(() => setStep('insert'), 1400);
      return () => clearTimeout(t);
    }
    if (step === 'verifying') {
      const t = setTimeout(() => setStep('done'), 1600);
      return () => clearTimeout(t);
    }
  }, [step]);

  return (
    <div className="h-full bg-white flex flex-col relative overflow-hidden">
      {/* Top bar */}
      <div className="pt-14 px-4 pb-2 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-soft flex items-center justify-center">
          <X size={20} className="text-ink" />
        </button>
        <div className="text-sm font-semibold text-ink">{t('exchangeScreen.title')}</div>
        <div className="w-10 h-10" />
      </div>

      {/* Progress dots */}
      <div className="px-8 py-2 flex items-center gap-2">
        {['opening', 'insert', 'take', 'verifying', 'done'].map((s, i) => {
          const currentIdx = ['opening', 'insert', 'take', 'verifying', 'done'].indexOf(step);
          const done = i < currentIdx;
          const active = i === currentIdx;
          return (
            <div
              key={s}
              className="flex-1 h-1 rounded-full transition-all duration-500"
              style={{
                background: done ? '#27ae60' : active ? '#f5ca49' : '#eee'
              }}
            />
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 pb-8">
        <AnimatePresence mode="wait">
          {step === 'opening' && <OpeningStep key="opening" cellNumber={cellNumber} />}
          {step === 'insert' && <InsertStep key="insert" cellNumber={cellNumber} onNext={() => setStep('take')} />}
          {step === 'take' && <TakeStep key="take" cellNumber={cellNumber} onNext={() => setStep('verifying')} />}
          {step === 'verifying' && <VerifyingStep key="verifying" />}
          {step === 'done' && <DoneStep key="done" onDone={onDone} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function OpeningStep({ cellNumber }) {
  const { t } = useTranslation('courier');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      className="text-center w-full"
    >
      <div className="mx-auto w-40 h-40 relative">
        {/* animated concentric circles */}
        {[0, 0.4, 0.8].map((delay, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1.4, delay, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-4 rounded-full border-2 border-brand"
          />
        ))}
        <div className="absolute inset-8 rounded-full bg-brand flex items-center justify-center">
          <span className="text-4xl font-bold text-ink">{cellNumber}</span>
        </div>
      </div>
      <div className="mt-8">
        <div className="text-2xl font-bold text-ink mb-2">{t('exchangeScreen.opening.title')}</div>
        <div className="text-sm text-ink-medium">
          {t('exchangeScreen.opening.subtitle')}
        </div>
      </div>
    </motion.div>
  );
}

function InsertStep({ cellNumber, onNext }) {
  const { t } = useTranslation('courier');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      className="text-center w-full"
    >
      <div className="mx-auto w-48 h-40 relative flex items-center justify-center">
        {/* Cell frame */}
        <div className="absolute inset-0 rounded-2xl border-2 border-dashed border-brand" />
        {/* Battery going in */}
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-24 h-32 rounded-xl bg-gradient-to-b from-ink-soft to-ink relative"
        >
          <div className="absolute top-2 left-2 right-2 h-1 rounded-full bg-white/20" />
          <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[8px] font-mono text-white/60">BAT-8891</div>
          <div className="absolute bottom-4 left-3 right-3 text-center">
            <div className="text-white/40 text-[9px] font-semibold uppercase">{t('exchangeScreen.chargeLabel')}</div>
            <div className="text-brand text-lg font-bold">12%</div>
          </div>
        </motion.div>
      </div>
      <div className="mt-8">
        <div className="text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">{t('exchangeScreen.step1of2')}</div>
        <div className="text-2xl font-bold text-ink mb-2">{t('exchangeScreen.insert.title')}</div>
        <div className="text-sm text-ink-medium mb-8">
          {t('exchangeScreen.insert.subtitle', { cell: cellNumber })}
        </div>
        <button
          onClick={onNext}
          className="w-full h-13 py-3.5 rounded-2xl bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors flex items-center justify-center gap-2"
        >
          {t('exchangeScreen.insert.cta')}
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}

function TakeStep({ cellNumber, onNext }) {
  const { t } = useTranslation('courier');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      className="text-center w-full"
    >
      <div className="mx-auto w-48 h-40 relative flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl border-2 border-brand bg-brand-bg" />
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-32 rounded-xl bg-gradient-to-b from-brand to-brand-dark relative"
        >
          <div className="absolute top-2 left-2 right-2 h-1 rounded-full bg-ink/20" />
          <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[8px] font-mono text-ink/60">BAT-2314</div>
          <div className="absolute bottom-4 left-3 right-3 text-center">
            <div className="text-ink/60 text-[9px] font-semibold uppercase">{t('exchangeScreen.chargeLabel')}</div>
            <div className="text-ink text-lg font-bold">98%</div>
          </div>
        </motion.div>
      </div>
      <div className="mt-8">
        <div className="text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">{t('exchangeScreen.step2of2')}</div>
        <div className="text-2xl font-bold text-ink mb-2">{t('exchangeScreen.take.title')}</div>
        <div className="text-sm text-ink-medium mb-8">
          {t('exchangeScreen.take.subtitle', { cell: cellNumber })}
        </div>
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-2xl bg-brand text-ink text-sm font-semibold hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
        >
          {t('exchangeScreen.take.cta')}
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}

function VerifyingStep() {
  const { t } = useTranslation('courier');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      className="text-center w-full"
    >
      <div className="mx-auto w-32 h-32 rounded-full border-4 border-surface-border border-t-brand animate-spin" />
      <div className="mt-8">
        <div className="text-2xl font-bold text-ink mb-2">{t('exchangeScreen.verifying.title')}</div>
        <div className="text-sm text-ink-medium max-w-[280px] mx-auto">
          {t('exchangeScreen.verifying.subtitle')}
        </div>
      </div>
    </motion.div>
  );
}

function DoneStep({ onDone }) {
  const { t } = useTranslation('courier');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="text-center w-full"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="mx-auto w-32 h-32 rounded-full bg-state-success flex items-center justify-center"
      >
        <motion.svg
          width="60" height="60" viewBox="0 0 24 24" fill="none"
        >
          <motion.path
            d="M5 12l5 5L20 7"
            stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          />
        </motion.svg>
      </motion.div>
      <div className="mt-8">
        <div className="text-2xl font-bold text-ink mb-2">{t('exchangeScreen.done.title')}</div>
        <div className="text-sm text-ink-medium mb-6">
          {t('exchangeScreen.done.subtitle')}
        </div>

        <div className="rounded-2xl bg-surface-soft p-4 mb-6 text-left">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-ink-medium">{t('exchangeScreen.done.newBattery')}</span>
            <span className="text-xs font-mono font-semibold text-ink">BAT-2314</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Battery size={16} className="text-state-success" />
            <span className="text-2xl font-bold text-ink">98%</span>
            <span className="text-xs text-ink-medium ml-auto">{t('exchangeScreen.done.range')}</span>
          </div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '98%' }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="h-full bg-state-success rounded-full"
            />
          </div>
        </div>

        <button
          onClick={onDone}
          className="w-full py-3.5 rounded-2xl bg-brand text-ink text-sm font-semibold hover:bg-brand-dark transition-colors"
        >
          {t('exchangeScreen.done.cta')}
        </button>
      </div>
    </motion.div>
  );
}
