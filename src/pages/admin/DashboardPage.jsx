import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Users, Zap, Wallet, Package, Battery, AlertTriangle,
  TrendingUp, TrendingDown, ArrowUpRight, MapPin, Clock,
  AlertOctagon, ShieldAlert, Building2, ChevronRight
} from 'lucide-react';
import { kpi, revenueChart, alerts, recentDeliveries, scooters, stations, ORDER_STATUSES } from '../../mocks/data';

export default function DashboardPage() {
  const { t } = useTranslation('admin');
  return (
    <div className="space-y-5">
      {/* Top KPIs */}
      <div className="grid grid-cols-6 gap-4">
        <KpiCard title={t('dashboardPage.kpi.activeCouriers')} data={kpi.activeCouriers} icon={Users} captionKey="activeCouriers" />
        <KpiCard title={t('dashboardPage.kpi.scootersInUse')}  data={kpi.scootersInUse}  icon={Zap} captionKey="scootersInUse" highlight />
        <KpiCard title={t('dashboardPage.kpi.revenueWeek')}    data={kpi.revenueWeek}    icon={Wallet}   captionKey="revenueWeek" span={2} />
        <KpiCard title={t('dashboardPage.kpi.activeDeliveries')} data={kpi.activeDeliveries} icon={Package} captionKey="activeDeliveries" />
        <KpiCard title={t('dashboardPage.kpi.batterySwaps')}   data={kpi.batterySwaps}   icon={Battery} captionKey="batterySwaps" />
      </div>

      {/* Row 2: chart + map */}
      <div className="grid grid-cols-3 gap-5">
        {/* Revenue chart */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('dashboardPage.revenueChart.periodLabel')}</div>
              <div className="text-lg font-bold text-ink">{t('dashboardPage.revenueChart.title')}</div>
            </div>
            <div className="flex items-center gap-4">
              <LegendDot color="#f5ca49" label={t('dashboardPage.revenueChart.legendRental')} />
              <LegendDot color="#1a1a1a" label={t('dashboardPage.revenueChart.legendDelivery')} />
            </div>
          </div>
          <RevenueChart />
        </div>

        {/* Mini map */}
        <div className="rounded-3xl bg-white border border-surface-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('dashboardPage.fleetMap.realtimeLabel')}</div>
              <div className="text-lg font-bold text-ink">{t('dashboardPage.fleetMap.title')}</div>
            </div>
            <button className="text-xs font-semibold text-brand-dark flex items-center gap-1">
              {t('dashboardPage.fleetMap.onMapButton')}
              <ArrowUpRight size={12} />
            </button>
          </div>
          <MiniMap />
        </div>
      </div>

      {/* Row 3: alerts + deliveries */}
      <div className="grid grid-cols-3 gap-5">
        {/* Alerts */}
        <div className="rounded-3xl bg-white border border-surface-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('dashboardPage.alerts.subtitle')}</div>
              <div className="text-lg font-bold text-ink">{t('dashboardPage.alerts.title')}</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-state-error/10 text-state-error">
              {t('dashboardPage.alerts.criticalCount', { count: alerts.filter(a => a.severity === 'error').length })}
            </span>
          </div>
          <div className="space-y-2">
            {alerts.map(alert => (
              <AlertRow key={alert.id} alert={alert} />
            ))}
          </div>
        </div>

        {/* Recent deliveries */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('dashboardPage.deliveries.periodLabel')}</div>
              <div className="text-lg font-bold text-ink">{t('dashboardPage.deliveries.title')}</div>
            </div>
            <button className="text-xs font-semibold text-brand-dark flex items-center gap-1">
              {t('dashboardPage.deliveries.allButton')}
              <ArrowUpRight size={12} />
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden border border-surface-border">
            <table className="w-full text-sm">
              <thead className="bg-surface-soft">
                <tr>
                  <Th>{t('dashboardPage.deliveries.columns.id')}</Th>
                  <Th>{t('dashboardPage.deliveries.columns.partner')}</Th>
                  <Th>{t('dashboardPage.deliveries.columns.courier')}</Th>
                  <Th>{t('dashboardPage.deliveries.columns.status')}</Th>
                  <Th align="right">{t('dashboardPage.deliveries.columns.amount')}</Th>
                  <Th align="right">{t('dashboardPage.deliveries.columns.time')}</Th>
                </tr>
              </thead>
              <tbody>
                {recentDeliveries.map((d, i) => (
                  <tr key={d.id} className={i < recentDeliveries.length - 1 ? 'border-b border-surface-border' : ''}>
                    <Td><span className="font-mono text-xs text-ink-medium">{d.id}</span></Td>
                    <Td><span className="font-semibold text-ink">{d.partner}</span></Td>
                    <Td>{d.courier}</Td>
                    <Td><DeliveryStatusChip status={d.status} /></Td>
                    <Td align="right"><span className="font-semibold text-ink tabular-nums">{d.payout} {t('data:units.som')}</span></Td>
                    <Td align="right"><span className="text-xs text-ink-medium">{t(`data:recentDeliveries.${d.id}.time`)}</span></Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── KPI Card ───
function KpiCard({ title, data, icon: Icon, captionKey, highlight, span }) {
  const { t } = useTranslation('admin');
  const isDown = data.trend === 'down';
  const unit = data.unitKey ? t(`data:units.${data.unitKey}`) : null;
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`rounded-3xl p-4 border transition-all ${
        highlight
          ? 'bg-ink text-white border-ink'
          : 'bg-white border-surface-border hover:border-brand/40'
      } ${span === 2 ? 'col-span-2' : ''}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
          highlight ? 'bg-brand text-ink' : 'bg-surface-soft text-ink-medium'
        }`}>
          <Icon size={16} />
        </div>
        <span className={`text-[10px] font-bold flex items-center gap-0.5 px-1.5 py-0.5 rounded-md ${
          isDown ? 'bg-state-error/10 text-state-error' : 'bg-state-success/10 text-state-success'
        }`}>
          {isDown ? <TrendingDown size={9} /> : <TrendingUp size={9} />}
          {data.delta}
        </span>
      </div>
      <div className={`text-[11px] mb-1 ${highlight ? 'text-white/50' : 'text-ink-medium'}`}>{title}</div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-bold tabular-nums leading-tight">
          {typeof data.value === 'number' && data.value > 999
            ? data.value.toLocaleString('ru-RU')
            : data.value}
        </span>
        {unit && (
          <span className={`text-xs font-semibold ${highlight ? 'text-white/60' : 'text-ink-medium'}`}>
            {unit}
          </span>
        )}
      </div>
      <div className={`text-[10px] mt-1 ${highlight ? 'text-white/40' : 'text-ink-light'}`}>{t(`data:kpi.${captionKey}.caption`)}</div>
    </motion.div>
  );
}

// ─── Legend Dot ───
function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      <span className="text-xs text-ink-medium font-medium">{label}</span>
    </div>
  );
}

// ─── Chart ───
function RevenueChart() {
  const { t } = useTranslation('admin');
  const max = Math.max(...revenueChart.map(d => d.rental + d.delivery));
  return (
    <div className="flex items-end justify-between h-52 gap-3">
      {revenueChart.map((d, i) => {
        const total = d.rental + d.delivery;
        const totalHeight = (total / max) * 100;
        const rentalHeight = (d.rental / total) * totalHeight;
        const deliveryHeight = (d.delivery / total) * totalHeight;
        const isToday = i === revenueChart.length - 1;
        return (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="text-[10px] font-semibold text-ink-medium tabular-nums">
              {(total).toFixed(0)}k
            </div>
            <div className="w-full flex flex-col justify-end" style={{ height: '160px' }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${deliveryHeight}%` }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                className="w-full bg-ink rounded-t-md"
              />
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${rentalHeight}%` }}
                transition={{ duration: 0.7, delay: i * 0.06 + 0.1, ease: 'easeOut' }}
                className={`w-full ${isToday ? 'bg-brand' : 'bg-brand/70'}`}
              />
            </div>
            <div className={`text-xs font-semibold ${isToday ? 'text-ink' : 'text-ink-medium'}`}>{t(`data:days.${d.day}`)}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Mini map ───
function MiniMap() {
  const { t } = useTranslation('admin');
  return (
    <div className="relative h-52 rounded-2xl map-grid overflow-hidden">
      {/* Road lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 30 Q 30 32, 55 40 T 100 45" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" fill="none" />
        <path d="M 20 0 Q 22 30, 40 50 T 45 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" fill="none" />
        <path d="M 0 70 Q 40 68, 70 75 T 100 78" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" fill="none" />
      </svg>

      {/* Scooter dots */}
      {scooters.filter(s => s.status === 'active').map(s => (
        <motion.div
          key={s.id}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: Math.random() * 0.5, type: 'spring' }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${s.mapPos.x}%`, top: `${s.mapPos.y}%` }}
        >
          <div className="relative">
            <span className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-state-info/50 animate-ping" />
            <div className="relative w-2.5 h-2.5 rounded-full bg-state-info border-2 border-white" />
          </div>
        </motion.div>
      ))}

      {/* Station markers */}
      {stations.slice(0, 4).map(st => (
        <div
          key={st.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${st.mapPos.x}%`, top: `${st.mapPos.y}%` }}
        >
          <div className="w-5 h-5 rounded-full bg-brand border-2 border-white flex items-center justify-center shadow">
            <Zap size={9} className="text-ink" fill="currentColor" />
          </div>
        </div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-3 bg-white/90 backdrop-blur rounded-lg px-2 py-1.5">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-state-info" />
          <span className="text-[10px] font-medium text-ink-medium">{t('dashboardPage.fleetMap.scooterCount')}</span>
        </div>
        <div className="w-px h-3 bg-surface-border" />
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-brand" />
          <span className="text-[10px] font-medium text-ink-medium">{t('dashboardPage.fleetMap.stationCount')}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Alerts ───
function AlertRow({ alert }) {
  const { t } = useTranslation('admin');
  const config = {
    error:   { icon: AlertOctagon,  color: '#eb5757', bg: 'rgba(235, 87, 87, 0.08)' },
    warning: { icon: AlertTriangle, color: '#f2994a', bg: 'rgba(242, 153, 74, 0.08)' },
    info:    { icon: ShieldAlert,   color: '#2d9cdb', bg: 'rgba(45, 156, 219, 0.08)' },
  }[alert.severity];
  const Icon = config.icon;

  return (
    <motion.div
      whileHover={{ x: 2 }}
      className="flex gap-3 p-3 rounded-2xl border border-transparent hover:border-surface-border cursor-pointer transition-all"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: config.bg, color: config.color }}
      >
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-ink truncate">{t(`data:alerts.${alert.id}.title`)}</div>
        <div className="text-[11px] text-ink-medium truncate">{t(`data:alerts.${alert.id}.text`)}</div>
        <div className="text-[10px] text-ink-light mt-0.5 flex items-center gap-1">
          <Clock size={9} />
          {t(`data:alerts.${alert.id}.time`)}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Table primitives ───
function Th({ children, align }) {
  return (
    <th className={`px-4 py-2.5 text-[10px] font-semibold text-ink-medium uppercase tracking-wider ${
      align === 'right' ? 'text-right' : 'text-left'
    }`}>{children}</th>
  );
}

function Td({ children, align }) {
  return (
    <td className={`px-4 py-3 text-sm text-ink ${align === 'right' ? 'text-right' : 'text-left'}`}>
      {children}
    </td>
  );
}

function DeliveryStatusChip({ status }) {
  const { t } = useTranslation('admin');
  const colorMap = {
    delivered:  'bg-state-success/10 text-state-success',
    picked_up:  'bg-brand/20 text-brand-dark',
    to_dropoff: 'bg-state-info/10 text-state-info',
    to_pickup:  'bg-state-info/10 text-state-info',
    accepted:   'bg-surface-soft text-ink-medium',
  };
  const color = colorMap[status] || colorMap.accepted;
  return (
    <span className={`inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-md ${color}`}>
      {t(`data:orderStatuses.${status}.short`)}
    </span>
  );
}
