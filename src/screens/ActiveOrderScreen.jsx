import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Navigation, MessageCircle, ChevronUp, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { incomingOrder, ORDER_STATUSES } from '../mocks/data';

export default function ActiveOrderScreen({ onFinishRequestPhoto }) {
  const { t } = useTranslation('courier');
  const [statusIdx, setStatusIdx] = useState(1); // start at 'to_pickup'
  const [expanded, setExpanded] = useState(false);
  const o = incomingOrder;

  const current = ORDER_STATUSES[statusIdx];
  const isDropoffPhase = statusIdx >= 4; // 4 = to_dropoff
  const activePoint = isDropoffPhase ? o.pointB : o.pointA;

  const nextStatus = () => {
    if (statusIdx >= ORDER_STATUSES.length - 2) {
      // last actionable step -> ask for photo
      onFinishRequestPhoto?.();
      return;
    }
    setStatusIdx(i => i + 1);
  };

  const ctaLabel = t('activeScreen.cta.' + current.key);

  return (
    <div className="h-full flex flex-col bg-white relative overflow-hidden">
      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-30 pt-11">
        <div className="px-4 pt-3 pb-3 flex items-center justify-between">
          <div className="rounded-full bg-white shadow-md px-3 h-9 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-state-success animate-pulse" />
            <span className="text-xs font-semibold text-ink">{t('activeScreen.activeOrder')}</span>
          </div>
          <div className="rounded-full bg-white shadow-md px-3 h-9 flex items-center">
            <span className="text-[11px] font-mono text-ink-medium">{o.id}</span>
          </div>
        </div>
      </div>

      {/* Map area */}
      <div className="flex-1 map-grid relative overflow-hidden">
        {/* Road curves */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 0 20 Q 30 25, 60 35 T 100 50" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 15 0 Q 20 40, 50 60 T 60 100" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 0 75 Q 40 70, 75 82 T 100 85" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 80 0 Q 85 30, 80 55 T 90 100" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
        </svg>

        {/* Route line A → B */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d={`M ${o.pointA.mapPos.x} ${o.pointA.mapPos.y} Q ${(o.pointA.mapPos.x + o.pointB.mapPos.x) / 2 + 4} ${(o.pointA.mapPos.y + o.pointB.mapPos.y) / 2 - 8}, ${o.pointB.mapPos.x} ${o.pointB.mapPos.y}`}
            stroke="#f5ca49"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeDasharray="1.5 1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>

        {/* Point A */}
        <MapMarker
          x={o.pointA.mapPos.x}
          y={o.pointA.mapPos.y}
          color="#f5ca49"
          label="A"
          active={!isDropoffPhase}
        />

        {/* Point B */}
        <MapMarker
          x={o.pointB.mapPos.x}
          y={o.pointB.mapPos.y}
          color="#27ae60"
          label="B"
          active={isDropoffPhase}
        />

        {/* Courier position — animate between points based on status */}
        <CourierMarker
          from={o.pointA.mapPos}
          to={o.pointB.mapPos}
          statusIdx={statusIdx}
        />
      </div>

      {/* Bottom sheet */}
      <motion.div
        layout
        className="absolute inset-x-0 bottom-0 bg-white rounded-t-3xl shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.15)] z-30"
      >
        {/* Handle */}
        <button
          onClick={() => setExpanded(v => !v)}
          className="w-full pt-2 pb-1 flex justify-center"
        >
          <div className="w-10 h-1 rounded-full bg-surface-border" />
        </button>

        <div className="px-5 pb-4">
          {/* Status header */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: isDropoffPhase ? '#27ae60' : '#f5ca49' }}
            />
            <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-light">
              {t('activeScreen.currentStage')}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="mb-4"
            >
              <div className="text-xl font-bold text-ink mb-1">{t('data:orderStatuses.' + current.key + '.label')}</div>
              <div className="text-xs text-ink-medium">
                {t('data:points.' + activePoint.labelKey)}: {activePoint.address}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="flex items-center gap-1 mb-4">
            {ORDER_STATUSES.slice(0, -1).map((s, i) => (
              <div
                key={s.key}
                className="flex-1 h-1 rounded-full transition-all duration-500"
                style={{
                  background: i < statusIdx ? '#27ae60' : i === statusIdx ? '#f5ca49' : '#eee'
                }}
              />
            ))}
          </div>

          {/* Contact card */}
          <div className="rounded-2xl bg-surface-soft p-3 mb-4 flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-ink"
              style={{ background: isDropoffPhase ? '#27ae60' : '#f5ca49' }}
            >
              {activePoint.contact.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-ink truncate">{activePoint.contact}</div>
              <div className="text-xs text-ink-medium">{activePoint.phone}</div>
            </div>
            <button className="w-10 h-10 rounded-full bg-state-success flex items-center justify-center">
              <Phone size={16} className="text-white" fill="white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-ink flex items-center justify-center">
              <MessageCircle size={16} className="text-white" />
            </button>
          </div>

          {/* Big CTA */}
          <button
            onClick={nextStatus}
            className="w-full h-14 rounded-2xl bg-ink text-white font-bold text-base hover:bg-ink-soft transition-colors flex items-center justify-center gap-2"
          >
            {ctaLabel}
            <ArrowRight size={18} />
          </button>

          {/* Secondary action */}
          <button className="w-full mt-2 py-2 text-xs text-ink-medium font-medium flex items-center justify-center gap-1">
            <Navigation size={12} />
            {t('activeScreen.openRoute')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function MapMarker({ x, y, color, label, active }) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <motion.div
        initial={{ scale: 0, y: -8 }}
        animate={{ scale: active ? 1.1 : 0.9, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative"
      >
        {active && (
          <span
            className="absolute -inset-2 rounded-full animate-pulse"
            style={{ background: `${color}30` }}
          />
        )}
        <div
          className="relative w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white text-ink font-bold text-sm"
          style={{ background: color }}
        >
          {label}
        </div>
        <div
          className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-3 h-3 rotate-45"
          style={{ background: color }}
        />
      </motion.div>
    </div>
  );
}

function CourierMarker({ from, to, statusIdx }) {
  // Interpolate courier position based on status
  // 0=accepted, 1=to_pickup, 2=at_pickup (at A), 3=picked_up (at A), 4=to_dropoff, 5=at_dropoff (at B), 6=delivered
  let x, y;
  if (statusIdx <= 1) {
    // moving from center-ish to A
    x = from.x + (statusIdx === 0 ? 8 : 4);
    y = from.y + (statusIdx === 0 ? 12 : 6);
  } else if (statusIdx <= 3) {
    x = from.x + 6;
    y = from.y + 4;
  } else if (statusIdx === 4) {
    // between
    x = (from.x + to.x) / 2;
    y = (from.y + to.y) / 2;
  } else {
    x = to.x - 4;
    y = to.y - 4;
  }

  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      animate={{ left: `${x}%`, top: `${y}%` }}
      transition={{ type: 'spring', stiffness: 60, damping: 18 }}
    >
      <div className="relative">
        <span className="absolute inset-0 w-8 h-8 rounded-full bg-state-info/30 animate-ping" />
        <div className="relative w-8 h-8 rounded-full bg-state-info border-4 border-white shadow-lg flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
            <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z"/>
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
