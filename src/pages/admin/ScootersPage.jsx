import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Search, Filter, MoreHorizontal, MapPin, Battery,
  User, Clock, ArrowLeft, Ban, Wrench, Navigation, Play,
  Circle, ChevronRight, AlertCircle
} from 'lucide-react';
import { scooters, scooterStatusMap, routeHistory } from '../../mocks/data';

export default function ScootersPage() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? scooters : scooters.filter(s => s.status === filter);

  if (selected) {
    return <ScooterDetail scooter={selected} onBack={() => setSelected(null)} />;
  }

  const counts = {
    all: scooters.length,
    active: scooters.filter(s => s.status === 'active').length,
    free: scooters.filter(s => s.status === 'free').length,
    maintenance: scooters.filter(s => s.status === 'maintenance').length,
    blocked: scooters.filter(s => s.status === 'blocked').length,
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex items-center gap-2">
        <FilterTab active={filter === 'all'} onClick={() => setFilter('all')} count={counts.all}>Все</FilterTab>
        <FilterTab active={filter === 'active'} onClick={() => setFilter('active')} count={counts.active} color="#27ae60">В аренде</FilterTab>
        <FilterTab active={filter === 'free'} onClick={() => setFilter('free')} count={counts.free} color="#2d9cdb">Свободны</FilterTab>
        <FilterTab active={filter === 'maintenance'} onClick={() => setFilter('maintenance')} count={counts.maintenance} color="#f2994a">На ТО</FilterTab>
        <FilterTab active={filter === 'blocked'} onClick={() => setFilter('blocked')} count={counts.blocked} color="#eb5757">Блок</FilterTab>
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white border border-surface-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface-soft border-b border-surface-border">
            <tr>
              <Th>ID / Модель</Th>
              <Th>Статус</Th>
              <Th>Курьер</Th>
              <Th>Аренда</Th>
              <Th>Заряд</Th>
              <Th>Последний сигнал</Th>
              <Th align="right"></Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <motion.tr
                key={s.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => setSelected(s)}
                className={`cursor-pointer hover:bg-surface-soft transition-colors ${
                  i < filtered.length - 1 ? 'border-b border-surface-border' : ''
                }`}
              >
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-brand-bg flex items-center justify-center">
                      <Zap size={14} className="text-brand-dark" />
                    </div>
                    <div>
                      <div className="font-mono font-semibold text-ink">{s.id}</div>
                      <div className="text-[11px] text-ink-medium">{s.model}</div>
                    </div>
                  </div>
                </Td>
                <Td><StatusChip status={s.status} /></Td>
                <Td>
                  {s.courier ? (
                    <div className="text-sm text-ink">{s.courier}</div>
                  ) : (
                    <span className="text-xs text-ink-light italic">не назначен</span>
                  )}
                </Td>
                <Td>
                  {s.rental ? <RentalChip status={s.rental} daysLeft={s.daysLeft} /> : <span className="text-xs text-ink-light">—</span>}
                </Td>
                <Td>
                  {s.battery > 0 ? (
                    <div className="flex items-center gap-2 min-w-[110px]">
                      <div className="flex-1 h-1.5 bg-surface-soft rounded-full overflow-hidden max-w-[70px]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${s.battery}%`,
                            background: s.battery > 40 ? '#27ae60' : s.battery > 20 ? '#f2994a' : '#eb5757'
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-ink tabular-nums w-8">{s.battery}%</span>
                    </div>
                  ) : (
                    <span className="text-xs text-ink-light">—</span>
                  )}
                </Td>
                <Td>
                  <div className="flex items-center gap-1.5 text-xs text-ink-medium">
                    <Clock size={11} />
                    {s.lastSeen}
                  </div>
                </Td>
                <Td align="right">
                  <ChevronRight size={16} className="text-ink-light inline" />
                </Td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer info */}
      <div className="flex items-center justify-between text-xs text-ink-medium px-1">
        <div>Показано {filtered.length} из {scooters.length} скутеров</div>
        <div className="flex items-center gap-1">
          Обновлено сейчас <span className="w-1.5 h-1.5 rounded-full bg-state-success animate-pulse ml-1" />
        </div>
      </div>
    </div>
  );
}

// ─── Detail view ───
function ScooterDetail({ scooter, onBack }) {
  const s = scooter;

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
              <h1 className="text-2xl font-bold text-ink font-mono">{s.id}</h1>
              <StatusChip status={s.status} />
            </div>
            <div className="text-sm text-ink-medium mt-0.5">{s.model}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="h-10 px-4 rounded-xl border border-surface-border text-sm font-semibold text-ink hover:bg-surface-soft transition-colors flex items-center gap-2">
            <Wrench size={14} />
            Отправить на ТО
          </button>
          <button className="h-10 px-4 rounded-xl bg-state-error/10 text-state-error text-sm font-semibold hover:bg-state-error/20 transition-colors flex items-center gap-2">
            <Ban size={14} />
            {s.status === 'blocked' ? 'Разблокировать' : 'Заблокировать'}
          </button>
        </div>
      </div>

      {/* Grid: map (2/3) + side info (1/3) */}
      <div className="grid grid-cols-3 gap-5">
        {/* Left: map with route */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-surface-border">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">GPS-трекинг</div>
              <div className="text-lg font-bold text-ink">Маршрут за сегодня</div>
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-medium">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-state-info" /> Курьер
              </span>
              <span className="flex items-center gap-1">
                <span className="w-4 h-0.5 bg-brand" /> Маршрут
              </span>
            </div>
          </div>

          {/* Map */}
          <div className="relative aspect-[4/3] map-grid">
            {/* Road lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 0 30 Q 30 32, 55 40 T 100 45" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
              <path d="M 20 0 Q 22 30, 40 50 T 45 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
              <path d="M 0 70 Q 40 68, 70 75 T 100 78" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
            </svg>

            {/* Route path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d={`M ${routeHistory.map(p => `${p.x} ${p.y}`).join(' L ')}`}
                stroke="#f5ca49"
                strokeWidth="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
            </svg>

            {/* Route waypoints */}
            {routeHistory.map((p, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 + 0.5 }}
                className="absolute w-1.5 h-1.5 rounded-full bg-brand -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              />
            ))}

            {/* Start marker */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${routeHistory[0].x}%`, top: `${routeHistory[0].y}%` }}
            >
              <div className="w-6 h-6 rounded-full bg-ink border-2 border-white shadow flex items-center justify-center">
                <Play size={10} className="text-brand ml-0.5" fill="currentColor" />
              </div>
            </div>

            {/* Current position */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.5, type: 'spring' }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${routeHistory[routeHistory.length - 1].x}%`,
                top: `${routeHistory[routeHistory.length - 1].y}%`
              }}
            >
              <div className="relative">
                <span className="absolute inset-0 w-8 h-8 rounded-full bg-state-info/30 animate-ping" />
                <div className="relative w-8 h-8 rounded-full bg-state-info border-4 border-white shadow-lg" />
              </div>
            </motion.div>
          </div>

          {/* Timeline strip */}
          <div className="p-4 border-t border-surface-border bg-surface-soft/50">
            <div className="flex items-center justify-between text-[11px] text-ink-medium mb-2">
              <span>{routeHistory[0].time}</span>
              <span className="font-semibold text-ink">За последние 7 часов</span>
              <span>{routeHistory[routeHistory.length - 1].time}</span>
            </div>
            <div className="h-1 rounded-full bg-white overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                className="h-full bg-brand rounded-full"
              />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              <MapStat label="Пройдено" value="24.3 км" />
              <MapStat label="Точек" value={routeHistory.length} />
              <MapStat label="Средняя" value="18 км/ч" />
              <MapStat label="Простои" value="42 мин" />
            </div>
          </div>
        </div>

        {/* Right: info panels */}
        <div className="space-y-4">
          {/* Battery */}
          <div className="rounded-3xl bg-white border border-surface-border p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Battery size={14} className="text-ink-medium" />
                <span className="text-xs font-semibold text-ink-medium">Аккумулятор</span>
              </div>
              <span className="text-[10px] font-mono text-ink-medium">BAT-8891</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-bold text-ink tabular-nums">{s.battery}</span>
              <span className="text-sm text-ink-medium font-semibold">%</span>
            </div>
            <div className="h-2 bg-surface-soft rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.battery}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full"
                style={{ background: s.battery > 40 ? '#27ae60' : s.battery > 20 ? '#f2994a' : '#eb5757' }}
              />
            </div>
            <div className="mt-3 text-[11px] text-ink-medium">
              Хватит на ~{Math.round(s.battery * 0.6)} км хода
            </div>
          </div>

          {/* Courier */}
          {s.courier && (
            <div className="rounded-3xl bg-white border border-surface-border p-5">
              <div className="text-xs font-semibold text-ink-medium mb-3 flex items-center gap-2">
                <User size={14} />
                Закреплённый курьер
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-brand flex items-center justify-center text-ink font-bold">
                  {s.courier.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">{s.courier}</div>
                  <div className="text-xs text-ink-medium">Рейтинг 4.8 ★</div>
                </div>
                <button className="text-xs font-semibold text-brand-dark">Открыть</button>
              </div>
              {s.rental && (
                <div className="mt-4 pt-4 border-t border-surface-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-ink-medium">Статус аренды</span>
                    <RentalChip status={s.rental} daysLeft={s.daysLeft} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-medium">Тариф</span>
                    <span className="text-xs font-semibold text-ink">3 000 сом / неделя</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Warning if blocked */}
          {s.status === 'blocked' && (
            <div className="rounded-3xl bg-state-error/5 border border-state-error/20 p-5">
              <div className="flex items-start gap-3">
                <AlertCircle size={18} className="text-state-error flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-state-error mb-1">Скутер заблокирован</div>
                  <div className="text-xs text-ink-medium leading-relaxed">
                    Курьер попытался вставить чужой аккумулятор в станцию ST-02. Антифрод сработал автоматически.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Small components ───
function FilterTab({ children, active, onClick, count, color }) {
  return (
    <button
      onClick={onClick}
      className={`h-9 px-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
        active
          ? 'bg-ink text-white'
          : 'bg-white border border-surface-border text-ink hover:border-brand'
      }`}
    >
      {color && <span className="w-2 h-2 rounded-full" style={{ background: color }} />}
      {children}
      <span className={`text-[10px] font-mono ${active ? 'text-white/50' : 'text-ink-light'}`}>
        {count}
      </span>
    </button>
  );
}

function StatusChip({ status }) {
  const c = scooterStatusMap[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-1 rounded-md"
      style={{ background: c.bg, color: c.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.color }} />
      {c.label}
    </span>
  );
}

function RentalChip({ status, daysLeft }) {
  const map = {
    paid:     { label: `${daysLeft} дн осталось`, color: 'text-state-success', bg: 'bg-state-success/10' },
    expiring: { label: `Истекает завтра`,         color: 'text-state-warning', bg: 'bg-state-warning/10' },
    overdue:  { label: `Просрочка ${Math.abs(daysLeft)} дн`, color: 'text-state-error',   bg: 'bg-state-error/10' },
  };
  const c = map[status];
  return (
    <span className={`text-[10px] font-semibold px-2 py-1 rounded-md ${c.color} ${c.bg}`}>
      {c.label}
    </span>
  );
}

function Th({ children, align }) {
  return (
    <th className={`px-5 py-3 text-[10px] font-semibold text-ink-medium uppercase tracking-wider ${
      align === 'right' ? 'text-right' : 'text-left'
    }`}>{children}</th>
  );
}

function Td({ children, align }) {
  return (
    <td className={`px-5 py-3.5 text-sm text-ink ${align === 'right' ? 'text-right' : 'text-left'}`}>
      {children}
    </td>
  );
}

function MapStat({ label, value }) {
  return (
    <div>
      <div className="text-[10px] text-ink-light uppercase tracking-wider font-semibold">{label}</div>
      <div className="text-sm font-bold text-ink tabular-nums">{value}</div>
    </div>
  );
}
