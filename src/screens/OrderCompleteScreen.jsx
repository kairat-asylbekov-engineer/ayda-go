import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Clock, Navigation, Wallet, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { incomingOrder } from '../mocks/data';

export default function OrderCompleteScreen({ onDone }) {
  const { t } = useTranslation('courier');
  const [showConfetti, setShowConfetti] = useState(false);
  const o = incomingOrder;

  useEffect(() => {
    setTimeout(() => setShowConfetti(true), 300);
  }, []);

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-brand-bg via-white to-white overflow-hidden relative">
      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="pt-14 px-5 pb-3" />

      {/* Body */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 z-10">
        {/* Success circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="w-24 h-24 rounded-full bg-state-success flex items-center justify-center mb-5 relative"
        >
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-state-success/40 animate-ping" />
          <motion.svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M5 12l5 5L20 7"
              stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            />
          </motion.svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-ink mb-2">{t('completeScreen.title')}</h2>
          <p className="text-sm text-ink-medium">{t('completeScreen.partnerNotified')}</p>
        </motion.div>

        {/* Payout card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, type: 'spring' }}
          className="w-full rounded-3xl bg-gradient-to-br from-ink to-ink-soft p-5 mb-4 relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-brand/20 blur-xl" />
          <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-state-success/10 blur-xl" />

          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <Wallet size={14} className="text-brand" />
              <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">{t('completeScreen.credited')}</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="text-5xl font-bold text-brand"
              >
                +{o.payout}
              </motion.span>
              <span className="text-lg text-white/70 font-semibold">{t('data:units.som')}</span>
            </div>
            <div className="text-xs text-white/60">
              {t('completeScreen.creditedNote')}
            </div>
          </div>
        </motion.div>

        {/* Delivery summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="w-full rounded-3xl bg-white border border-surface-border p-4 mb-4"
        >
          <div className="grid grid-cols-3 gap-3">
            <SummaryStat icon={<Navigation size={14} />} value={`${o.distance}`} unit={t('completeScreen.unitKm')} label={t('completeScreen.stats.distance')} />
            <SummaryStat icon={<Clock size={14} />} value="16" unit={t('completeScreen.unitMin')} label={t('completeScreen.stats.time')} />
            <SummaryStat icon={<TrendingUp size={14} />} value="+5" unit="🎯" label={t('completeScreen.stats.experience')} />
          </div>
        </motion.div>

        {/* Rate customer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="w-full rounded-3xl bg-white border border-surface-border p-4 mb-6"
        >
          <div className="text-xs text-ink-medium mb-2 text-center">{t('completeScreen.rateRecipient')}</div>
          <div className="flex justify-center gap-2">
            {[1,2,3,4,5].map(i => (
              <button key={i} className="p-1 hover:scale-110 transition-transform">
                <Star size={26} className="text-brand" fill="currentColor" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="p-4 border-t border-surface-border bg-white z-10"
      >
        <button
          onClick={onDone}
          className="w-full h-14 rounded-2xl bg-brand text-ink font-bold text-base hover:bg-brand-dark transition-colors"
        >
          {t('completeScreen.continueWork')}
        </button>
      </motion.div>
    </div>
  );
}

function SummaryStat({ icon, value, unit, label }) {
  return (
    <div className="text-center">
      <div className="w-8 h-8 rounded-lg bg-surface-soft mx-auto mb-2 flex items-center justify-center text-ink-medium">
        {icon}
      </div>
      <div className="text-lg font-bold text-ink leading-tight tabular-nums">
        {value} <span className="text-xs text-ink-medium font-medium">{unit}</span>
      </div>
      <div className="text-[10px] text-ink-light mt-0.5">{label}</div>
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  const colors = ['#f5ca49', '#27ae60', '#2d9cdb', '#eb5757', '#f2994a'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map(i => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const duration = 2.5 + Math.random() * 1.5;
        const color = colors[i % colors.length];
        const size = 6 + Math.random() * 6;
        const rotate = Math.random() * 360;
        return (
          <motion.div
            key={i}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{ y: '110vh', opacity: 0, rotate: rotate + 720 }}
            transition={{ duration, delay, ease: 'easeIn' }}
            className="absolute"
            style={{
              left: `${left}%`,
              top: 0,
              width: size,
              height: size,
              background: color,
              borderRadius: i % 2 === 0 ? '50%' : '2px',
            }}
          />
        );
      })}
    </div>
  );
}
