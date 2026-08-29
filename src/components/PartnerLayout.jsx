import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard, Package, PlusCircle, Wallet,
  Code, FileBarChart, Settings, Search, Bell, ArrowLeft,
  ChevronDown, LogOut
} from 'lucide-react';
import { partner } from '../mocks/data';
import LanguageSwitcher from './LanguageSwitcher';

const NAV_ITEMS = [
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'orders',    icon: Package,     badge: 3 },
  { key: 'create',    icon: PlusCircle, highlight: true },
  { key: 'balance',   icon: Wallet },
  { key: 'api',       icon: Code },
  { key: 'reports',   icon: FileBarChart },
  { key: 'settings',  icon: Settings },
];

export default function PartnerLayout({ children, active, onNav, pageTitle, pageSubtitle }) {
  const { t } = useTranslation('partner');
  return (
    <div className="min-h-screen flex bg-surface-soft">
      {/* Sidebar — light with brand accents */}
      <aside className="w-64 bg-white border-r border-surface-border flex flex-col fixed inset-y-0 left-0 z-40">
        {/* Partner brand */}
        <div className="h-16 flex items-center px-5 border-b border-surface-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-ink font-bold">
              Z
            </div>
            <div>
              <div className="text-sm font-bold text-ink leading-tight">{partner.name}</div>
              <div className="text-[10px] text-ink-medium">{t('cabinetLabel')}</div>
            </div>
          </div>
        </div>

        {/* Powered by badge */}
        <div className="px-5 pt-3">
          <div className="rounded-lg bg-surface-soft px-3 py-2 flex items-center justify-between">
            <div className="text-[10px] text-ink-medium">{t('poweredBy')}</div>
            <img src="/logo.png" alt="Ayda Go" className="h-4" />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pt-3 pb-3 overflow-y-auto no-scrollbar">
          {NAV_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const isActive = item.key === active;
            const clickable = ['dashboard', 'orders', 'create', 'balance'].includes(item.key);

            // Separator before "API" section
            const separator = item.key === 'api';

            return (
              <React.Fragment key={item.key}>
                {separator && <div className="my-2 h-px bg-surface-border mx-3" />}
                <button
                  onClick={() => clickable && onNav?.(item.key)}
                  disabled={!clickable}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 relative ${
                    isActive
                      ? 'bg-ink text-white'
                      : item.highlight
                      ? 'bg-brand text-ink hover:bg-brand-dark'
                      : 'text-ink-medium hover:bg-surface-soft hover:text-ink disabled:hover:bg-transparent disabled:hover:text-ink-medium disabled:opacity-50'
                  }`}
                >
                  <Icon size={16} className="flex-shrink-0" />
                  <span className="flex-1 text-left">{t(`nav.${item.key}`)}</span>
                  {item.badge !== undefined && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-brand text-ink' : 'bg-state-error text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Balance quick view */}
        <div className="border-t border-surface-border p-3">
          <button
            onClick={() => onNav?.('balance')}
            className="w-full rounded-2xl bg-gradient-to-br from-ink to-ink-soft p-3 text-left hover:from-ink-soft hover:to-ink transition-all"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase tracking-wider text-white/50 font-semibold">{t('balanceLabel')}</span>
              <Wallet size={12} className="text-brand" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-white tabular-nums">{partner.balance.toLocaleString('ru-RU')}</span>
              <span className="text-xs text-white/60">{t('data:units.som')}</span>
            </div>
            <div className="mt-1.5 text-[10px] text-brand hover:underline">
              {t('topUp')}
            </div>
          </button>
        </div>

        {/* User */}
        <div className="border-t border-surface-border p-3">
          <button className="w-full flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-surface-soft transition-colors">
            <div className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center text-ink text-[11px] font-bold">
              АК
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-xs font-semibold text-ink truncate">{partner.contact}</div>
              <div className="text-[10px] text-ink-medium">{t(`data:contactRole.${partner.contactRoleKey}`)}</div>
            </div>
            <ChevronDown size={14} className="text-ink-light" />
          </button>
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
            <div className="text-xs text-ink-medium">{pageSubtitle}</div>
            <div className="text-sm font-semibold text-ink">{pageTitle}</div>
          </div>

          {/* Environment badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-state-success/10 border border-state-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-state-success" />
            <span className="text-[10px] font-semibold text-state-success uppercase tracking-wider">{t('environment')}</span>
          </div>

          {/* Search */}
          <div className="relative w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light" />
            <input
              placeholder={t('searchPlaceholder')}
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-soft text-sm outline-none border border-transparent focus:border-brand focus:bg-white transition-all"
            />
          </div>

          <LanguageSwitcher />

          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl bg-surface-soft flex items-center justify-center hover:bg-brand-bg transition-colors">
            <Bell size={16} className="text-ink" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-state-error" />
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
