import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Zap, MapPin, Battery,
  Package, Building2, Wallet, Warehouse, BarChart3,
  Search, Bell, Settings, ArrowLeft, ChevronDown
} from 'lucide-react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Дашборд',      icon: LayoutDashboard },
  { key: 'couriers',  label: 'Курьеры',      icon: Users,      count: 189 },
  { key: 'scooters',  label: 'Скутеры',      icon: Zap,        count: 250 },
  { key: 'stations',  label: 'Станции',      icon: MapPin,     count: 6 },
  { key: 'batteries', label: 'Аккумуляторы', icon: Battery },
  { key: 'deliveries',label: 'Доставки',     icon: Package,    badge: 42 },
  { key: 'partners',  label: 'Партнёры',     icon: Building2 },
  { key: 'payments',  label: 'Оплаты',       icon: Wallet },
  { key: 'storage',   label: 'Склад',        icon: Warehouse },
  { key: 'analytics', label: 'Аналитика',    icon: BarChart3 },
];

export default function AdminLayout({ children, active, onNav, pageTitle, pageSubtitle }) {
  return (
    <div className="min-h-screen flex bg-surface-soft">
      {/* Sidebar */}
      <aside className="w-64 bg-ink text-white flex flex-col fixed inset-y-0 left-0 z-40">
        {/* Brand */}
        <div className="h-16 flex items-center px-5 border-b border-white/5">
          <img src="/logo.png" alt="Ayda Go" className="h-9" />
        </div>

        {/* Panel label */}
        <div className="px-5 pt-4 pb-2">
          <div className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
            Панель управления
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pb-3 overflow-y-auto no-scrollbar">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = item.key === active;
            const clickable = ['dashboard', 'scooters', 'stations'].includes(item.key);
            return (
              <button
                key={item.key}
                onClick={() => clickable && onNav?.(item.key)}
                disabled={!clickable}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 relative ${
                  isActive
                    ? 'bg-brand text-ink'
                    : 'text-white/70 hover:bg-white/5 hover:text-white disabled:hover:bg-transparent disabled:hover:text-white/70'
                }`}
              >
                <Icon size={17} className="flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.count !== undefined && (
                  <span className={`text-[10px] font-mono ${isActive ? 'text-ink/50' : 'text-white/30'}`}>
                    {item.count}
                  </span>
                )}
                {item.badge !== undefined && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-brand text-ink">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-white/5 p-3">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-ink text-xs font-bold">
              ЭТ
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">Эрбол Ырысбаев</div>
              <div className="text-[10px] text-white/50">Суперадмин</div>
            </div>
            <button className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center">
              <Settings size={14} className="text-white/60" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-surface-border flex items-center px-6 gap-4 sticky top-0 z-30">
          <Link
            to="/"
            className="w-9 h-9 rounded-xl bg-surface-soft hover:bg-brand-bg flex items-center justify-center transition-colors"
          >
            <ArrowLeft size={16} className="text-ink" />
          </Link>

          <div className="flex-1">
            <div className="text-xs text-ink-medium">
              {pageSubtitle || 'Панель управления'}
            </div>
            <div className="text-sm font-semibold text-ink">{pageTitle}</div>
          </div>

          {/* Search */}
          <div className="relative w-80">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light" />
            <input
              placeholder="Поиск: курьер, скутер, заказ..."
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-soft text-sm outline-none border border-transparent focus:border-brand focus:bg-white transition-all"
            />
          </div>

          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl bg-surface-soft flex items-center justify-center hover:bg-brand-bg transition-colors">
            <Bell size={16} className="text-ink" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-state-error" />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
