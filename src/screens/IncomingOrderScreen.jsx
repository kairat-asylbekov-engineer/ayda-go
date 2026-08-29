import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Package, Clock, Phone, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { incomingOrder } from '../mocks/data';

const TIMEOUT_SEC = 20;

export default function IncomingOrderScreen({ onAccept, onDecline }) {
  const { t } = useTranslation('courier');
  const [seconds, setSeconds] = useState(TIMEOUT_SEC);

  useEffect(() => {
    if (seconds <= 0) {
      onDecline?.();
      return;
    }
    const t = setTimeout(() => setSeconds(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, onDecline]);

  const progress = seconds / TIMEOUT_SEC;
  const o = incomingOrder;

  return (
    <div className="h-full flex flex-col bg-white relative overflow-hidden">
      {/* Notification banner (animated in) */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="pt-14 px-4 pb-3 bg-gradient-to-b from-brand-bg to-white"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, -8, 8, -6, 6, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.4 }}
            className="w-10 h-10 rounded-full bg-brand flex items-center justify-center"
          >
            <Package size={20} className="text-ink" />
          </motion.div>
          <div className="flex-1">
            <div className="text-xs font-semibold text-ink-medium">{t('incomingScreen.newOrder')}</div>
            <div className="text-sm font-bold text-ink">Ayda Go · {o.partner.name}</div>
          </div>
          <div className="relative w-11 h-11">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="17" strokeWidth="3" fill="none" stroke="#eee"/>
              <motion.circle
                cx="20" cy="20" r="17"
                strokeWidth="3" fill="none"
                stroke={seconds < 6 ? '#eb5757' : '#f5ca49'}
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 17}
                animate={{ strokeDashoffset: (1 - progress) * 2 * Math.PI * 17 }}
                transition={{ duration: 0.9, ease: 'linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums">
              {seconds}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Body */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex-1 overflow-y-auto no-scrollbar px-5"
      >
        {/* Payout */}
        <div className="text-center py-5">
          <div className="text-[11px] uppercase tracking-wider text-ink-light font-semibold mb-1">
            {t('incomingScreen.youWillReceive')}
          </div>
          <div className="text-5xl font-bold text-ink tabular-nums">
            {o.payout} <span className="text-2xl text-ink-medium font-semibold">{t('data:units.som')}</span>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs text-ink-medium">
            <div className="flex items-center gap-1">
              <Navigation size={12} />
              <span className="font-semibold text-ink">{t('incomingScreen.distanceKm', { value: o.distance })}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-ink-light" />
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span className="font-semibold text-ink">~{t('incomingScreen.minutes', { value: o.estimatedMinutes })}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-ink-light" />
            <span className="font-semibold text-brand-dark">{t('data:tariffs.' + o.tariffId + '.label')}</span>
          </div>
        </div>

        {/* Route */}
        <div className="rounded-3xl bg-surface-soft p-4 mb-4">
          <RoutePoint
            index="A"
            color="#f5ca49"
            label={t('data:points.' + o.pointA.labelKey)}
            address={o.pointA.address}
            contact={o.pointA.contact}
          />
          {/* Dotted connector */}
          <div className="ml-4 pl-4 border-l-2 border-dashed border-surface-border h-6" />
          <RoutePoint
            index="B"
            color="#27ae60"
            label={t('data:points.' + o.pointB.labelKey)}
            address={o.pointB.address}
            contact={o.pointB.contact}
          />
        </div>

        {/* Cargo details */}
        <div className="rounded-2xl bg-white border border-surface-border p-4 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-medium">{t('incomingScreen.cargoType')}</span>
            <span className="font-semibold text-ink">{t('data:cargo.types.' + o.cargo.typeKey)}</span>
          </div>
          <div className="h-px bg-surface-border my-2.5" />
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-medium">{t('incomingScreen.size')}</span>
            <span className="font-semibold text-ink">{t('data:cargo.sizes.' + o.cargo.sizeKey)} · {o.cargo.weightKg} {t('data:units.kgShort')}</span>
          </div>
          {o.requiresPin && (
            <>
              <div className="h-px bg-surface-border my-2.5" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-medium">{t('incomingScreen.confirmation')}</span>
                <span className="font-semibold text-state-warning">{t('incomingScreen.photoPinRequired')}</span>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* CTAs */}
      <div className="p-4 border-t border-surface-border bg-white grid grid-cols-[auto_1fr] gap-3">
        <button
          onClick={onDecline}
          className="w-14 h-14 rounded-2xl border border-surface-border flex items-center justify-center hover:bg-surface-soft transition-colors"
        >
          <X size={20} className="text-ink-medium" />
        </button>
        <button
          onClick={onAccept}
          className="h-14 rounded-2xl bg-brand text-ink font-bold text-base hover:bg-brand-dark transition-colors relative overflow-hidden"
        >
          <motion.span
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-y-0 w-1/3 bg-white/20 skew-x-12"
          />
          {t('incomingScreen.accept')}
        </button>
      </div>
    </div>
  );
}

function RoutePoint({ index, color, label, address, contact }) {
  return (
    <div className="flex gap-3">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-ink flex-shrink-0"
        style={{ background: color }}
      >
        {index}
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <div className="text-[11px] uppercase tracking-wider text-ink-light font-semibold mb-0.5">{label}</div>
        <div className="text-sm font-semibold text-ink leading-snug mb-1">{address}</div>
        <div className="text-xs text-ink-medium">{contact}</div>
      </div>
    </div>
  );
}
