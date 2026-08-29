import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, MapPin, Zap, ChevronRight, Bell, Wallet, Power, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { courier, scooter } from '../mocks/data';

export default function HomeScreen({ onNavigate }) {
  const { t } = useTranslation('courier');
  const [isOn, setIsOn] = useState(true);
  const [transitioning, setTransitioning] = useState(false);
  const [ripple, setRipple] = useState(0);

  const togglePower = () => {
    if (transitioning) return;
    setTransitioning(true);
    setRipple(r => r + 1);
    setTimeout(() => {
      setIsOn(v => !v);
      setTransitioning(false);
    }, 900);
  };

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="pt-14 px-5 pb-3 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-ink font-bold">
            {courier.name.split(' ').map(w => w[0]).join('')}
          </div>
          <div>
            <div className="text-[11px] text-ink-light font-medium">{t('homeScreen.courierLabel')}</div>
            <div className="text-sm font-semibold text-ink">{courier.name}</div>
          </div>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-surface-soft flex items-center justify-center">
          <Bell size={18} className="text-ink" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-state-error" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        {/* Rental status card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-5 mt-2 rounded-3xl bg-gradient-to-br from-ink to-ink-soft p-5 relative overflow-hidden"
        >
          {/* decorative background pattern */}
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-brand/10 blur-2xl" />
          <div className="absolute -right-4 -bottom-12 w-32 h-32 rounded-full bg-brand/5 blur-xl" />

          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-state-success animate-pulse" />
              <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">{t('homeScreen.rentalActive')}</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl font-bold text-white">{scooter.rental.daysLeft}</span>
              <span className="text-sm text-white/70">{t('homeScreen.daysLeft')}</span>
            </div>
            <div className="text-xs text-white/60 mb-4">{t('homeScreen.rentalUntil', { date: scooter.rental.endsAt, price: scooter.rental.weeklyPrice.toLocaleString('ru-RU') })}</div>

            <button
              onClick={() => onNavigate?.('payment')}
              className="w-full h-11 rounded-xl bg-brand text-ink text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-dark transition-colors"
            >
              <Wallet size={16} />
              {t('homeScreen.extendRental')}
            </button>
          </div>
        </motion.div>

        {/* Scooter card */}
        <div className="mx-5 mt-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] uppercase tracking-wider text-ink-light font-semibold">{t('homeScreen.myScooter')}</span>
            <span className="text-[11px] text-ink-medium font-mono">{scooter.id}</span>
          </div>

          <div className="rounded-3xl bg-surface-soft p-5 relative overflow-hidden">
            {/* Power button — the star of the show */}
            <div className="flex flex-col items-center py-2">
              <motion.button
                onClick={togglePower}
                whileTap={{ scale: 0.95 }}
                className="relative w-28 h-28 rounded-full flex items-center justify-center focus:outline-none"
                style={{
                  background: isOn
                    ? 'radial-gradient(circle at 30% 30%, #f5ca49, #d4a82e)'
                    : 'radial-gradient(circle at 30% 30%, #444, #222)',
                  boxShadow: isOn
                    ? '0 10px 40px -8px rgba(245, 202, 73, 0.6), inset 0 -4px 0 rgba(0,0,0,0.1)'
                    : '0 10px 30px -8px rgba(0,0,0,0.3), inset 0 -4px 0 rgba(0,0,0,0.3)',
                }}
              >
                {/* pulse rings when on */}
                {isOn && (
                  <>
                    <span className="absolute inset-0 rounded-full bg-brand/30 animate-ping-slow" />
                    <span className="absolute -inset-2 rounded-full border border-brand/40" />
                  </>
                )}
                {/* ripple on click */}
                <AnimatePresence>
                  {transitioning && (
                    <motion.span
                      key={ripple}
                      initial={{ scale: 0.6, opacity: 0.6 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full bg-white pointer-events-none"
                    />
                  )}
                </AnimatePresence>
                <Power size={44} className={isOn ? 'text-ink' : 'text-white/60'} strokeWidth={2.5} />
              </motion.button>

              <div className="mt-4 text-center">
                <div className="text-[11px] uppercase tracking-wider text-ink-light font-semibold mb-1">
                  {transitioning ? t('homeScreen.sendingCommand') : (isOn ? t('homeScreen.scooterOn') : t('homeScreen.scooterOff'))}
                </div>
                <div className="text-xs text-ink-medium">
                  {isOn ? t('homeScreen.tapToTurnOff') : t('homeScreen.tapToTurnOn')}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-surface-border my-4" />

            {/* Battery indicator */}
            <BatteryIndicator charge={scooter.battery.charge} range={scooter.battery.estimatedRange} />

            {/* Meta info */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-3">
                <div className="text-[10px] text-ink-light uppercase font-semibold tracking-wider mb-1">{t('homeScreen.model')}</div>
                <div className="text-xs font-semibold text-ink">{scooter.model}</div>
              </div>
              <div className="rounded-2xl bg-white p-3">
                <div className="text-[10px] text-ink-light uppercase font-semibold tracking-wider mb-1">{t('homeScreen.batteryLabel')}</div>
                <div className="text-xs font-semibold text-ink font-mono">{scooter.battery.id}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mx-5 mt-4">
          <button
            onClick={() => onNavigate?.('stations')}
            className="w-full rounded-3xl bg-white border border-surface-border p-4 flex items-center gap-4 hover:border-brand transition-colors group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center group-hover:bg-brand transition-colors">
              <Zap size={22} className="text-brand-dark group-hover:text-ink transition-colors" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-semibold text-ink">{t('homeScreen.replaceBattery')}</div>
              <div className="text-xs text-ink-medium">{t('homeScreen.nearestStation')}</div>
            </div>
            <ChevronRight size={18} className="text-ink-light" />
          </button>

          <button className="mt-3 w-full rounded-3xl bg-white border border-surface-border p-4 flex items-center gap-4 hover:border-brand transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center group-hover:bg-brand transition-colors">
              <MapPin size={22} className="text-brand-dark group-hover:text-ink transition-colors" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-semibold text-ink">{t('homeScreen.allStations')}</div>
              <div className="text-xs text-ink-medium">{t('homeScreen.stationsCount')}</div>
            </div>
            <ChevronRight size={18} className="text-ink-light" />
          </button>
        </div>
      </div>

      {/* Bottom tab bar */}
      <div className="h-20 border-t border-surface-border bg-white flex items-center justify-around px-4 pb-4">
        <TabItem icon={<Zap size={20} />} label={t('homeScreen.tabHome')} active />
        <TabItem icon={<MapPin size={20} />} label={t('homeScreen.tabStations')} onClick={() => onNavigate?.('stations')} />
        <TabItem icon={<Wallet size={20} />} label={t('homeScreen.tabPayment')} />
        <TabItem icon={<Bell size={20} />} label={t('homeScreen.tabProfile')} />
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

function BatteryIndicator({ charge, range }) {
  const { t } = useTranslation('courier');
  const color = charge > 40 ? '#f5ca49' : charge > 20 ? '#f2994a' : '#eb5757';
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Battery size={16} className="text-ink-medium" />
          <span className="text-xs font-semibold text-ink">{t('homeScreen.batteryCharge')}</span>
        </div>
        <span className="text-lg font-bold text-ink tabular-nums">{charge}%</span>
      </div>
      <div className="h-3 bg-white rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${charge}%` }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}dd)` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-ink-medium">
        <span>{t('homeScreen.rangeLeft', { range })}</span>
        <span className="text-state-success font-medium">{t('homeScreen.enoughForShift')}</span>
      </div>
    </div>
  );
}
