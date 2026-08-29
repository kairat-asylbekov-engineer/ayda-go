import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Navigation, Zap, Clock, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { stations } from '../mocks/data';

const statusColor = (s) => {
  if (s === 'ok') return { bg: '#27ae60', ring: 'rgba(39, 174, 96, 0.2)' };
  if (s === 'warn') return { bg: '#f2994a', ring: 'rgba(242, 153, 74, 0.2)' };
  return { bg: '#eb5757', ring: 'rgba(235, 87, 87, 0.2)' };
};

export default function StationsMapScreen({ onNavigate, onBack }) {
  const { t } = useTranslation('courier');
  const [selected, setSelected] = useState(stations[0]);

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-white">
      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-30 pt-11">
        <div className="px-4 pt-3 pb-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center backdrop-blur"
          >
            <ArrowLeft size={18} className="text-ink" />
          </button>
          <div className="rounded-full bg-white shadow-lg px-4 h-10 flex items-center gap-2">
            <MapPin size={14} className="text-brand-dark" />
            <span className="text-xs font-semibold text-ink">{t('stationsScreen.cityLabel')}</span>
          </div>
          <div className="w-10 h-10" />
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 map-grid relative overflow-hidden">
        {/* Fake road lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 0 30 Q 30 32, 55 40 T 100 45" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 20 0 Q 22 30, 40 50 T 45 100" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 0 70 Q 40 68, 70 75 T 100 78" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
          <path d="M 65 0 Q 68 40, 75 60 T 80 100" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none" />
        </svg>

        {/* Courier position (blue dot) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <span className="absolute inset-0 w-6 h-6 rounded-full bg-state-info/30 animate-ping" />
            <div className="relative w-6 h-6 rounded-full bg-state-info border-4 border-white shadow-lg" />
          </div>
        </div>

        {/* Station markers */}
        {stations.map((st) => {
          const color = statusColor(st.status);
          const isSelected = selected?.id === st.id;
          return (
            <button
              key={st.id}
              onClick={() => setSelected(st)}
              className="absolute -translate-x-1/2 -translate-y-full focus:outline-none"
              style={{ left: `${st.mapPos.x}%`, top: `${st.mapPos.y}%` }}
            >
              <motion.div
                initial={{ scale: 0, y: -10 }}
                animate={{ scale: isSelected ? 1.15 : 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative"
              >
                {isSelected && (
                  <span
                    className="absolute -inset-2 rounded-full animate-pulse"
                    style={{ background: color.ring }}
                  />
                )}
                <div
                  className="relative w-11 h-11 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                  style={{ background: color.bg }}
                >
                  <Zap size={18} className="text-white" fill="currentColor" />
                </div>
                {/* Pin tail */}
                <div
                  className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-3 h-3 rotate-45"
                  style={{ background: color.bg }}
                />
                {/* Badge with count */}
                <div className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-ink text-white text-[10px] font-bold flex items-center justify-center px-1">
                  {st.chargedCells}
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute left-4 z-20" style={{ bottom: 380 }}>
        <div className="rounded-2xl bg-white/95 backdrop-blur shadow-lg px-3 py-2.5 space-y-1.5">
          <LegendItem color="#27ae60" label={t('stationsScreen.legend.charged')} />
          <LegendItem color="#f2994a" label={t('stationsScreen.legend.low')} />
          <LegendItem color="#eb5757" label={t('stationsScreen.legend.empty')} />
        </div>
      </div>

      {/* Bottom sheet with selected station */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="absolute inset-x-0 bottom-0 bg-white rounded-t-3xl shadow-2xl z-30"
          >
            <div className="pt-2 pb-4 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-surface-border" />
            </div>
            <div className="px-5 pb-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-ink">{selected.name}</h3>
                    <StatusChip status={selected.status} />
                  </div>
                  <div className="text-xs text-ink-medium">{selected.address}</div>
                </div>
              </div>

              {/* Distance + walk time */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-ink-medium">
                  <Navigation size={12} />
                  <span className="font-semibold text-ink">{t('stationsScreen.distance', { value: selected.distance })}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-ink-medium">
                  <Clock size={12} />
                  <span className="font-semibold text-ink">{t('stationsScreen.walkTime', { value: selected.walkMinutes })}</span>
                </div>
              </div>

              {/* Cells summary */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <CellStat count={selected.chargedCells} total={selected.totalCells} label={t('stationsScreen.cells.charged')} color="#27ae60" />
                <CellStat count={selected.chargingCells} total={selected.totalCells} label={t('stationsScreen.cells.charging')} color="#f2994a" />
                <CellStat count={selected.emptyCells} total={selected.totalCells} label={t('stationsScreen.cells.empty')} color="#999" />
              </div>

              {/* CTAs */}
              <div className="flex gap-3">
                <button className="flex-1 h-12 rounded-2xl border border-surface-border text-sm font-semibold text-ink flex items-center justify-center gap-2">
                  <Navigation size={16} />
                  {t('stationsScreen.route')}
                </button>
                <button
                  onClick={() => onNavigate?.('scan', selected.id)}
                  disabled={selected.chargedCells === 0}
                  className="flex-[1.4] h-12 rounded-2xl bg-brand text-ink text-sm font-semibold flex items-center justify-center gap-2 disabled:bg-surface-soft disabled:text-ink-light hover:bg-brand-dark transition-colors"
                >
                  <Zap size={16} />
                  {t('stationsScreen.scanQr')}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
      <span className="text-[11px] text-ink font-medium">{label}</span>
    </div>
  );
}

function StatusChip({ status }) {
  const { t } = useTranslation('courier');
  const map = {
    ok: { bg: 'bg-state-success/10', text: 'text-state-success', label: t('stationsScreen.status.ok') },
    warn: { bg: 'bg-state-warning/10', text: 'text-state-warning', label: t('stationsScreen.status.warn') },
    empty: { bg: 'bg-state-error/10', text: 'text-state-error', label: t('stationsScreen.status.empty') },
  };
  const m = map[status];
  return <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${m.bg} ${m.text}`}>{m.label}</span>;
}

function CellStat({ count, total, label, color }) {
  return (
    <div className="rounded-2xl bg-surface-soft p-3">
      <div className="flex items-baseline gap-1 mb-0.5">
        <span className="text-lg font-bold text-ink tabular-nums">{count}</span>
        <span className="text-[10px] text-ink-light">/ {total}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        <span className="text-[10px] font-medium text-ink-medium">{label}</span>
      </div>
    </div>
  );
}
