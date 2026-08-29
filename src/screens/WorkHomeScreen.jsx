import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, MapPin, Wallet, Zap, TrendingUp, Star, Clock, ChevronRight, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { courier, workStats, recentOrders } from '../mocks/data';

export default function WorkHomeScreen({ onNavigate }) {
  const { t } = useTranslation('courier');
  const [online, setOnline] = useState(false);
  const [waitingForOrder, setWaitingForOrder] = useState(false);

  // When going online, simulate waiting for an order then trigger incoming
  useEffect(() => {
    if (!online) return;
    setWaitingForOrder(true);
    const t = setTimeout(() => {
      onNavigate?.('incoming');
    }, 2400);
    return () => clearTimeout(t);
  }, [online, onNavigate]);

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="pt-14 px-5 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-ink font-bold">
            {courier.name.split(' ').map(w => w[0]).join('')}
          </div>
          <div>
            <div className="text-[11px] text-ink-light font-medium">{t('workHomeScreen.modeLabel')}</div>
            <div className="text-sm font-semibold text-ink flex items-center gap-1.5">
              {t('workHomeScreen.workMode')}
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-bg text-brand-dark">{t('workHomeScreen.deliveryChip')}</span>
            </div>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-surface-soft flex items-center justify-center">
          <Bell size={18} className="text-ink" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        {/* Online switch card */}
        <div className="mx-5 mt-2">
          <motion.div
            layout
            className="rounded-3xl p-5 relative overflow-hidden transition-colors"
            style={{ background: online ? '#1a1a1a' : '#f7f7f7' }}
          >
            {/* Decorative glow when online */}
            {online && (
              <>
                <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-brand/15 blur-2xl" />
                <div className="absolute -left-4 -bottom-8 w-32 h-32 rounded-full bg-state-success/10 blur-2xl" />
              </>
            )}

            <div className="relative flex items-center gap-4">
              {/* Big toggle */}
              <button
                onClick={() => setOnline(v => !v)}
                className="relative w-16 h-16 rounded-2xl flex items-center justify-center focus:outline-none"
                style={{
                  background: online ? '#f5ca49' : '#ffffff',
                  boxShadow: online
                    ? '0 8px 24px -6px rgba(245, 202, 73, 0.5)'
                    : '0 2px 8px -2px rgba(0,0,0,0.08)',
                }}
              >
                {online && <span className="absolute inset-0 rounded-2xl bg-brand/40 animate-ping" />}
                <Package size={28} className={online ? 'text-ink' : 'text-ink-light'} strokeWidth={2.2} />
              </button>

              <div className="flex-1 min-w-0">
                <div className={`text-lg font-bold ${online ? 'text-white' : 'text-ink'}`}>
                  {online ? t('workHomeScreen.online') : t('workHomeScreen.offline')}
                </div>
                <div className={`text-xs ${online ? 'text-white/60' : 'text-ink-medium'}`}>
                  {online
                    ? (waitingForOrder ? t('workHomeScreen.searchingOrder') : t('workHomeScreen.readyForOrders'))
                    : t('workHomeScreen.tapToStart')}
                </div>
              </div>

              {online && (
                <div className="flex flex-col items-end">
                  <span className="w-2.5 h-2.5 rounded-full bg-state-success animate-pulse" />
                </div>
              )}
            </div>

            {/* Waiting indicator */}
            <AnimatePresence>
              {waitingForOrder && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="relative mt-4 pt-4 border-t border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-brand/30 border-t-brand animate-spin" />
                    <div className="text-xs text-white/80">
                      {t('workHomeScreen.scanningPickupPoints')}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mx-5 mt-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] uppercase tracking-wider text-ink-light font-semibold">{t('workHomeScreen.today')}</span>
            <span className="text-[11px] text-ink-medium">{new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatCard
              icon={<Wallet size={16} />}
              value={`${workStats.earnedToday.toLocaleString('ru-RU')} ${t('workHomeScreen.somAbbrev')}`}
              label={t('workHomeScreen.stats.earned')}
              trend={`+${180}`}
            />
            <StatCard
              icon={<Package size={16} />}
              value={workStats.ordersCompleted}
              label={t('workHomeScreen.stats.orders')}
              trend={`+2`}
            />
            <StatCard
              icon={<Clock size={16} />}
              value={`${workStats.onlineHours}${t('workHomeScreen.hoursAbbrev')}`}
              label={t('workHomeScreen.stats.onlineTime')}
            />
            <StatCard
              icon={<Star size={16} />}
              value={workStats.rating}
              label={t('workHomeScreen.stats.rating')}
              gold
            />
          </div>
        </div>

        {/* Recent orders */}
        <div className="mx-5 mt-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] uppercase tracking-wider text-ink-light font-semibold">{t('workHomeScreen.recentOrders')}</span>
            <button className="text-[11px] font-semibold text-brand-dark flex items-center gap-0.5">
              {t('workHomeScreen.viewAll')}
              <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {recentOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="rounded-2xl bg-white border border-surface-border p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-state-success/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="#27ae60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">
                    {order.from} → {order.to}
                  </div>
                  <div className="text-[11px] text-ink-medium">
                    {order.time} · {order.id}
                  </div>
                </div>
                <div className="text-sm font-bold text-ink">
                  +{order.payout} {t('workHomeScreen.somAbbrev')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom tab bar */}
      <div className="h-20 border-t border-surface-border bg-white flex items-center justify-around px-4 pb-4">
        <TabItem icon={<Zap size={20} />} label={t('workHomeScreen.tabRental')} onClick={() => onNavigate?.('rental')} />
        <TabItem icon={<Package size={20} />} label={t('workHomeScreen.tabWork')} active />
        <TabItem icon={<MapPin size={20} />} label={t('workHomeScreen.tabMap')} />
        <TabItem icon={<Bell size={20} />} label={t('workHomeScreen.tabProfile')} />
      </div>
    </div>
  );
}

function TabItem({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 py-1 px-2">
      <span className={active ? 'text-ink' : 'text-ink-light'}>{icon}</span>
      <span className={`text-[10px] font-semibold ${active ? 'text-ink' : 'text-ink-light'}`}>{label}</span>
    </button>
  );
}

function StatCard({ icon, value, label, trend, gold }) {
  return (
    <div className="rounded-2xl bg-white border border-surface-border p-3.5">
      <div className="flex items-center justify-between mb-2">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${gold ? 'bg-brand text-ink' : 'bg-surface-soft text-ink-medium'}`}>
          {icon}
        </div>
        {trend && (
          <span className="text-[10px] font-bold text-state-success flex items-center gap-0.5">
            <TrendingUp size={10} />
            {trend}
          </span>
        )}
      </div>
      <div className="text-xl font-bold text-ink tabular-nums leading-tight">{value}</div>
      <div className="text-[11px] text-ink-medium mt-0.5">{label}</div>
    </div>
  );
}
