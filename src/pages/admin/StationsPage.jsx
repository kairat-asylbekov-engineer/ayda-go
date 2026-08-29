import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  MapPin, ArrowLeft, Zap, Battery, AlertCircle, Check, X,
  Activity, Clock, ExternalLink, RotateCw, Terminal, Lock, Unlock
} from 'lucide-react';
import { stations, getStationCells } from '../../mocks/data';

export default function StationsPage() {
  const { t } = useTranslation('admin');
  const [selected, setSelected] = useState(null);

  if (selected) {
    return <StationDetail station={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="grid grid-cols-3 gap-5">
      {/* Map — takes 2 columns */}
      <div className="col-span-2 rounded-3xl bg-white border border-surface-border overflow-hidden">
        <div className="p-5 flex items-center justify-between border-b border-surface-border">
          <div>
            <div className="text-xs text-ink-medium mb-0.5">{t('stationsPage.subtitle')}</div>
            <div className="text-lg font-bold text-ink">{t('stationsPage.title')}</div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-state-success" />
              <span className="text-ink-medium">{t('stationsPage.status.ok')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-state-warning" />
              <span className="text-ink-medium">{t('stationsPage.status.warn')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-state-error" />
              <span className="text-ink-medium">{t('stationsPage.status.empty')}</span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="relative aspect-[4/3] map-grid">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 0 30 Q 30 32, 55 40 T 100 45" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
            <path d="M 20 0 Q 22 30, 40 50 T 45 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
            <path d="M 0 70 Q 40 68, 70 75 T 100 78" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
            <path d="M 65 0 Q 68 40, 75 60 T 80 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
          </svg>

          {/* Station markers */}
          {stations.map(st => {
            const color = st.status === 'ok' ? '#27ae60' : st.status === 'warn' ? '#f2994a' : '#eb5757';
            return (
              <button
                key={st.id}
                onClick={() => setSelected(st)}
                className="absolute -translate-x-1/2 -translate-y-full focus:outline-none group"
                style={{ left: `${st.mapPos.x}%`, top: `${st.mapPos.y}%` }}
              >
                <motion.div
                  initial={{ scale: 0, y: -10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: Math.random() * 0.3 }}
                  className="relative"
                >
                  {/* Hover ring */}
                  <span
                    className="absolute -inset-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `${color}30` }}
                  />
                  <div
                    className="relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 border-white group-hover:scale-110 transition-transform"
                    style={{ background: color }}
                  >
                    <Zap size={18} className="text-white" fill="currentColor" />
                  </div>
                  <div
                    className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-3 h-3 rotate-45"
                    style={{ background: color }}
                  />
                  {/* Cells count badge */}
                  <div className="absolute -top-1 -right-1 min-w-[22px] h-5 rounded-full bg-ink text-white text-[10px] font-bold flex items-center justify-center px-1.5">
                    {st.chargedCells}/{st.totalCells}
                  </div>

                  {/* Label */}
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-ink text-white text-[10px] font-semibold px-2 py-1 rounded-md">
                      {st.name}
                    </div>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: stations list */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-ink-medium uppercase tracking-wider px-1">
          {t('stationsPage.listTitle')}
        </div>
        {stations.map((st, i) => (
          <StationListItem key={st.id} station={st} onClick={() => setSelected(st)} index={i} />
        ))}
      </div>
    </div>
  );
}

// ─── Station list item ───
function StationListItem({ station, onClick, index }) {
  const color = station.status === 'ok' ? '#27ae60' : station.status === 'warn' ? '#f2994a' : '#eb5757';
  const pct = (station.chargedCells / station.totalCells) * 100;

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ x: -2 }}
      className="w-full rounded-2xl bg-white border border-surface-border hover:border-brand p-4 text-left transition-all group"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-sm font-bold text-ink">{station.name}</div>
          <div className="text-[11px] text-ink-medium">{station.address}</div>
        </div>
        <span
          className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
          style={{ background: color }}
        />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-surface-soft rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, delay: index * 0.05 + 0.2 }}
            className="h-full rounded-full"
            style={{ background: color }}
          />
        </div>
        <div className="text-xs font-mono font-semibold text-ink tabular-nums">
          {station.chargedCells}/{station.totalCells}
        </div>
      </div>
    </motion.button>
  );
}

// ─── Detail view ───
function StationDetail({ station, onBack }) {
  const { t } = useTranslation('admin');
  const [cells] = useState(() => getStationCells(station).sort((a, b) => a.number - b.number));
  const [openingCell, setOpeningCell] = useState(null);

  const openCell = (cellNumber) => {
    setOpeningCell(cellNumber);
    setTimeout(() => setOpeningCell(null), 1800);
  };

  const color = station.status === 'ok' ? '#27ae60' : station.status === 'warn' ? '#f2994a' : '#eb5757';
  const statusLabel = station.status === 'ok'
    ? t('stationsPage.status.ok')
    : station.status === 'warn'
      ? t('stationsPage.status.warn')
      : t('stationsPage.status.empty');

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white border border-surface-border hover:border-brand flex items-center justify-center transition-colors"
          >
            <ArrowLeft size={16} className="text-ink" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-ink">{station.name}</h1>
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-1 rounded-md"
                style={{ background: `${color}20`, color }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                {statusLabel}
              </span>
            </div>
            <div className="text-sm text-ink-medium mt-0.5 flex items-center gap-2">
              <MapPin size={12} />
              {station.address}
              <span className="text-ink-light">·</span>
              <span className="font-mono">{station.id}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="h-10 px-4 rounded-xl border border-surface-border text-sm font-semibold text-ink hover:bg-surface-soft transition-colors flex items-center gap-2">
            <RotateCw size={14} />
            {t('stationsPage.detail.rebootButton')}
          </button>
          <button className="h-10 px-4 rounded-xl bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors flex items-center gap-2">
            <ExternalLink size={14} />
            {t('stationsPage.detail.onMapButton')}
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        <SummaryCard icon={Battery} label={t('stationsPage.detail.summary.totalCells')} value={station.totalCells} />
        <SummaryCard icon={Check} label={t('stationsPage.detail.summary.charged')} value={station.chargedCells} color="#27ae60" />
        <SummaryCard icon={Zap} label={t('stationsPage.detail.summary.charging')} value={station.chargingCells} color="#f2994a" />
        <SummaryCard icon={X} label={t('stationsPage.detail.summary.empty')} value={station.emptyCells} color="#999" />
      </div>

      {/* Grid: cells + log */}
      <div className="grid grid-cols-3 gap-5">
        {/* Cells grid */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('stationsPage.detail.cellsSubtitle')}</div>
              <div className="text-lg font-bold text-ink">{t('stationsPage.detail.cellsTitle')}</div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-ink-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-state-success animate-pulse" />
              {t('stationsPage.detail.updatedNow')}
            </div>
          </div>

          {/* Cells grid — physical layout */}
          <div className="grid grid-cols-4 gap-3">
            {cells.map((cell, i) => (
              <CellCard
                key={cell.number}
                cell={cell}
                onOpen={() => openCell(cell.number)}
                opening={openingCell === cell.number}
                index={i}
              />
            ))}
          </div>

          {/* Overlay for opening */}
          <AnimatePresence>
            {openingCell !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-3xl p-8 max-w-sm text-center"
                >
                  <div className="mx-auto w-20 h-20 rounded-full bg-brand flex items-center justify-center mb-4 relative">
                    <span className="absolute inset-0 rounded-full bg-brand/40 animate-ping" />
                    <Unlock size={32} className="text-ink relative z-10" />
                  </div>
                  <div className="text-lg font-bold text-ink mb-1">{t('stationsPage.detail.sendingCommand')}</div>
                  <div className="text-sm text-ink-medium">
                    {t('stationsPage.detail.openingCellText', { number: openingCell })}
                  </div>
                  <div className="mt-4 text-[10px] font-mono text-ink-light">
                    ST-01/CELL-{openingCell}/UNLOCK
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: event log */}
        <div className="rounded-3xl bg-white border border-surface-border overflow-hidden flex flex-col">
          <div className="p-5 border-b border-surface-border">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-ink-medium" />
              <div className="text-lg font-bold text-ink">{t('stationsPage.detail.eventLogTitle')}</div>
            </div>
            <div className="text-xs text-ink-medium mt-0.5">{t('stationsPage.detail.eventLogSubtitle')}</div>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <EventLog />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Cell card ───
function CellCard({ cell, onOpen, opening, index }) {
  const { t } = useTranslation('admin');
  const config = {
    charged: {
      bg: 'bg-state-success/5',
      border: 'border-state-success/30',
      color: '#27ae60',
      label: t('stationsPage.cellState.charged'),
    },
    charging: {
      bg: 'bg-state-warning/5',
      border: 'border-state-warning/30',
      color: '#f2994a',
      label: t('stationsPage.cellState.charging'),
    },
    empty: {
      bg: 'bg-surface-soft',
      border: 'border-surface-border',
      color: '#999',
      label: t('stationsPage.cellState.empty'),
    },
  }[cell.state];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: opening ? 0.95 : 1 }}
      transition={{ delay: index * 0.04, type: 'spring' }}
      className={`rounded-2xl border-2 p-3 relative overflow-hidden ${config.bg} ${config.border}`}
    >
      {/* Cell number */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] font-bold text-ink-medium">{t('stationsPage.cellCard.cellLabel')}</div>
        <div
          className="w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center"
          style={{ background: config.color, color: 'white' }}
        >
          {cell.number}
        </div>
      </div>

      {/* Battery visual */}
      {cell.state !== 'empty' ? (
        <>
          <div className="relative h-14 rounded-lg bg-white/60 mb-2 overflow-hidden border" style={{ borderColor: `${config.color}30` }}>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${cell.charge}%` }}
              transition={{ duration: 0.9, delay: index * 0.04 + 0.2 }}
              className="absolute bottom-0 inset-x-0"
              style={{ background: `linear-gradient(180deg, ${config.color}80, ${config.color})` }}
            />
            {/* Charge % */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-ink tabular-nums drop-shadow-sm">
                {cell.charge}%
              </span>
            </div>
            {/* Charging animation */}
            {cell.state === 'charging' && (
              <div className="absolute top-1 right-1">
                <Zap size={10} className="text-state-warning animate-pulse" fill="currentColor" />
              </div>
            )}
          </div>
          <div className="text-[10px] text-ink-medium truncate">
            <span className="font-mono">BAT-{2300 + cell.number * 3}</span>
          </div>
        </>
      ) : (
        <div className="h-14 rounded-lg border-2 border-dashed border-surface-border flex items-center justify-center mb-2">
          <X size={14} className="text-ink-light" />
        </div>
      )}

      {/* Open button */}
      <button
        onClick={onOpen}
        className="mt-2 w-full h-7 rounded-lg bg-white border border-surface-border text-[10px] font-semibold text-ink hover:bg-ink hover:text-white transition-colors flex items-center justify-center gap-1"
      >
        <Unlock size={10} />
        {t('stationsPage.cellCard.openButton')}
      </button>
    </motion.div>
  );
}

// ─── Event log ───
function EventLog() {
  const { t } = useTranslation('admin');
  const rawEvents = [
    { time: '15:42:18', type: 'swap' },
    { time: '15:38:04', type: 'unlock' },
    { time: '15:24:11', type: 'swap' },
    { time: '15:18:52', type: 'warning' },
    { time: '15:02:33', type: 'unlock' },
    { time: '14:48:19', type: 'swap' },
    { time: '14:31:07', type: 'antifraud' },
    { time: '14:22:44', type: 'swap' },
    { time: '14:15:28', type: 'unlock' },
    { time: '14:02:11', type: 'system' },
  ];

  const eventTexts = t('stationsPage.eventLog.events', { returnObjects: true });
  const events = rawEvents.map((e, i) => ({ ...e, text: eventTexts[i] }));

  const iconMap = {
    swap:      { icon: Battery,     color: '#27ae60' },
    unlock:    { icon: Unlock,      color: '#2d9cdb' },
    warning:   { icon: AlertCircle, color: '#f2994a' },
    antifraud: { icon: Lock,        color: '#eb5757' },
    system:    { icon: Terminal,    color: '#666' },
  };

  return (
    <div>
      {events.map((event, i) => {
        const { icon: Icon, color } = iconMap[event.type];
        return (
          <div key={i} className="px-5 py-3 flex gap-3 border-b border-surface-border last:border-0 hover:bg-surface-soft transition-colors">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${color}15`, color }}
            >
              <Icon size={13} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-ink leading-snug">{event.text}</div>
              <div className="text-[10px] font-mono text-ink-light mt-0.5">{event.time}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Summary card ───
function SummaryCard({ icon: Icon, label, value, color = '#666' }) {
  return (
    <div className="rounded-2xl bg-white border border-surface-border p-4">
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: `${color}15`, color }}
        >
          <Icon size={13} />
        </div>
        <span className="text-xs font-semibold text-ink-medium">{label}</span>
      </div>
      <div className="text-2xl font-bold text-ink tabular-nums">{value}</div>
    </div>
  );
}
