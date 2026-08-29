import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Wallet, PlusCircle, TrendingUp, TrendingDown, Package, Check, ArrowRight } from 'lucide-react';
import { partner, balanceHistory } from '../../mocks/data';

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000];

export default function PartnerBalancePage() {
  const { t } = useTranslation('partner');
  const [amount, setAmount] = useState(25000);
  const [showTopup, setShowTopup] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleTopup = () => {
    setProcessing(true);
    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => {
        setShowTopup(false);
        setSuccess(false);
        setProcessing(false);
      }, 1500);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-3 gap-5">
      {/* Left: balance card + history */}
      <div className="col-span-2 space-y-5">
        {/* Big balance card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-br from-ink to-ink-soft p-8 text-white relative overflow-hidden"
        >
          <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-brand/15 blur-2xl" />
          <div className="absolute -left-4 -bottom-8 w-32 h-32 rounded-full bg-brand/10 blur-xl" />

          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Wallet size={18} className="text-brand" />
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">{t('balancePage.currentBalance')}</span>
            </div>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-6xl font-bold text-brand tabular-nums">{partner.balance.toLocaleString('ru-RU')}</span>
              <span className="text-2xl text-white/70 font-semibold">{t('data:units.som')}</span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 pt-6 border-t border-white/10">
              <BalanceStat label={t('balancePage.stats.monthlySpend')} value={`${partner.monthlySpend.toLocaleString('ru-RU')} ${t('data:units.som')}`} icon={<TrendingDown size={12} />} />
              <BalanceStat label={t('balancePage.stats.avgCheck')} value={`184 ${t('data:units.som')}`} icon={<Package size={12} />} />
              <BalanceStat label={t('balancePage.stats.partnerTariff')} value={t('balancePage.stats.partnerTariffValue')} icon={<Check size={12} />} />
            </div>

            <button
              onClick={() => setShowTopup(true)}
              className="h-12 px-6 rounded-xl bg-brand text-ink font-bold text-sm hover:bg-brand-dark transition-colors flex items-center gap-2"
            >
              <PlusCircle size={16} />
              {t('balancePage.topUpBalance')}
            </button>
          </div>
        </motion.div>

        {/* History */}
        <div className="rounded-3xl bg-white border border-surface-border p-5">
          <div className="mb-4">
            <div className="text-xs text-ink-medium mb-0.5">{t('balancePage.history.eyebrow')}</div>
            <div className="text-lg font-bold text-ink">{t('balancePage.history.title')}</div>
          </div>
          <div className="space-y-2">
            {balanceHistory.map((tr, i) => (
              <TransactionRow key={i} transaction={tr} />
            ))}
          </div>
        </div>
      </div>

      {/* Right: quick top-up */}
      <div className="space-y-4">
        <div className="rounded-3xl bg-brand-bg border border-brand/30 p-5">
          <div className="text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
            {t('balancePage.autoTopup.badge')}
          </div>
          <div className="text-sm font-bold text-ink mb-2">
            {t('balancePage.autoTopup.title')}
          </div>
          <div className="text-xs text-ink-medium mb-3">
            {t('balancePage.autoTopup.description')}
          </div>
          <button className="text-xs font-bold text-brand-dark flex items-center gap-1">
            {t('balancePage.autoTopup.configure')}
            <ArrowRight size={12} />
          </button>
        </div>

        <div className="rounded-3xl bg-white border border-surface-border p-5">
          <div className="text-xs font-semibold text-ink-medium uppercase tracking-wider mb-3">
            {t('balancePage.paymentMethods.title')}
          </div>
          <div className="space-y-2">
            <PaymentMethod name="Finik" isDefault />
            <PaymentMethod name={t('balancePage.paymentMethods.bankAccount')} />
            <PaymentMethod name={t('balancePage.paymentMethods.cashOffice')} />
          </div>
        </div>
      </div>

      {/* Top-up modal */}
      <AnimatePresence>
        {showTopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !processing && setShowTopup(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-md p-6"
            >
              {success ? (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="mx-auto w-16 h-16 rounded-full bg-state-success flex items-center justify-center mb-4"
                  >
                    <Check size={28} className="text-white" strokeWidth={3} />
                  </motion.div>
                  <div className="text-xl font-bold text-ink mb-1">{t('balancePage.modal.success')}</div>
                  <div className="text-sm text-ink-medium">+{amount.toLocaleString('ru-RU')} {t('data:units.som')}</div>
                </div>
              ) : (
                <>
                  <div className="mb-5">
                    <div className="text-xs text-ink-medium mb-0.5">{t('balancePage.modal.title')}</div>
                    <div className="text-xl font-bold text-ink">{t('balancePage.modal.subtitle')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {QUICK_AMOUNTS.map(a => (
                      <button
                        key={a}
                        onClick={() => setAmount(a)}
                        className={`h-12 rounded-xl text-sm font-semibold transition-colors ${
                          amount === a
                            ? 'bg-brand text-ink'
                            : 'bg-surface-soft text-ink hover:bg-brand-bg'
                        }`}
                      >
                        {a.toLocaleString('ru-RU')} {t('data:units.som')}
                      </button>
                    ))}
                  </div>

                  <div className="mb-5">
                    <div className="text-xs font-semibold text-ink-medium mb-1.5">{t('balancePage.modal.otherAmount')}</div>
                    <div className="relative">
                      <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(Number(e.target.value))}
                        className="w-full h-14 px-4 pr-16 rounded-xl border border-surface-border text-2xl font-bold text-ink outline-none focus:border-brand text-right tabular-nums"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-ink-medium font-semibold">
                        {t('data:units.som')}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-surface-soft p-3 mb-5 flex items-center justify-between">
                    <span className="text-xs text-ink-medium">{t('balancePage.modal.paymentMethod')}</span>
                    <span className="text-sm font-semibold text-ink">Finik</span>
                  </div>

                  <button
                    onClick={handleTopup}
                    disabled={processing}
                    className="w-full h-12 rounded-xl bg-brand text-ink font-bold text-sm hover:bg-brand-dark disabled:bg-surface-soft disabled:text-ink-light transition-colors flex items-center justify-center gap-2"
                  >
                    {processing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                        {t('balancePage.modal.processing')}
                      </>
                    ) : (
                      <>
                        {t('balancePage.modal.submit', { amount: amount.toLocaleString('ru-RU'), unit: t('data:units.som') })}
                      </>
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BalanceStat({ label, value, icon }) {
  return (
    <div>
      <div className="flex items-center gap-1 mb-1">
        <span className="text-white/40">{icon}</span>
        <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">{label}</span>
      </div>
      <div className="text-sm font-bold text-white">{value}</div>
    </div>
  );
}

function TransactionRow({ transaction }) {
  const { t } = useTranslation('partner');
  const isTopup = transaction.type === 'topup';
  const dateText = `${transaction.day} ${t('data:months.' + transaction.month)} ${transaction.time}`;
  return (
    <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-surface-soft transition-colors">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
        isTopup ? 'bg-state-success/10 text-state-success' : 'bg-surface-soft text-ink-medium'
      }`}>
        {isTopup ? <TrendingUp size={16} /> : <Package size={16} />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-ink">
          {isTopup ? t('balancePage.transactions.topupVia', { method: transaction.method }) : t('balancePage.transactions.deliveryOrder', { orderId: transaction.orderId })}
        </div>
        <div className="text-[11px] text-ink-medium">{dateText}</div>
      </div>
      <div className="text-right">
        <div className={`text-sm font-bold tabular-nums ${isTopup ? 'text-state-success' : 'text-ink'}`}>
          {isTopup ? '+' : ''}{transaction.amount.toLocaleString('ru-RU')} {t('data:units.som')}
        </div>
        <div className="text-[10px] text-ink-medium tabular-nums">
          {t('balancePage.transactions.balancePrefix')} {transaction.balanceAfter.toLocaleString('ru-RU')}
        </div>
      </div>
    </div>
  );
}

function PaymentMethod({ name, isDefault }) {
  const { t } = useTranslation('partner');
  return (
    <div className="flex items-center justify-between p-3 rounded-xl border border-surface-border hover:border-brand transition-colors">
      <span className="text-sm font-semibold text-ink">{name}</span>
      {isDefault && (
        <span className="text-[10px] font-semibold text-state-success bg-state-success/10 px-2 py-0.5 rounded">
          {t('balancePage.paymentMethods.default')}
        </span>
      )}
    </div>
  );
}
