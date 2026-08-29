import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  MapPin, User, Phone, Package, MessageSquare, Zap, Clock,
  Check, Info, ShieldCheck, Wallet, ArrowRight, Sparkles
} from 'lucide-react';
import { tariffs, partner } from '../../mocks/data';

export default function CreateOrderPage({ onCreated, onNav }) {
  const { t } = useTranslation('partner');
  const [tariff, setTariff] = useState('standard');
  const [requirePin, setRequirePin] = useState(false);
  const [insurance, setInsurance] = useState(false);
  const [form, setForm] = useState({
    pickupAddress: 'ул. Киевская 95, магазин Zoomart',
    pickupContact: 'Айгуль',
    pickupPhone: '+996 555 100 200',
    dropoffAddress: '',
    dropoffName: '',
    dropoffPhone: '',
    cargoType: '',
    itemValue: '',
    comment: '',
  });

  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState(false);

  const cargoTypeOptions = t('createOrderPage.cargoTypes', { returnObjects: true });

  // Simulated distance calculation
  const distance = form.dropoffAddress.length > 5 ? 3.4 : 0;
  const activeTariff = tariffs.find(t2 => t2.id === tariff);
  const basePrice = activeTariff.basePrice;
  const distancePrice = Math.round(distance * 25);
  const insurancePrice = insurance ? 50 : 0;
  const total = distance > 0 ? basePrice + distancePrice + insurancePrice : 0;

  const canCreate = form.dropoffAddress.length > 5 && form.dropoffName && form.dropoffPhone;

  const handleCreate = () => {
    setCreating(true);
    setTimeout(() => {
      setCreated(true);
    }, 1400);
  };

  if (created) {
    return <OrderCreatedSuccess onDone={() => onNav?.('orders')} total={total} />;
  }

  return (
    <div className="grid grid-cols-[1fr_400px] gap-6 items-start">
      {/* Left: Form */}
      <div className="space-y-4">
        {/* Section: Pickup */}
        <FormSection number="1" title={t('createOrderPage.sections.pickup')} icon={<MapPin size={16} />} color="#f5ca49">
          <div className="grid grid-cols-1 gap-3">
            <Field label={t('createOrderPage.fields.pickupAddress')} required>
              <input
                type="text"
                value={form.pickupAddress}
                onChange={e => setForm({ ...form, pickupAddress: e.target.value })}
                className="input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t('createOrderPage.fields.contactPerson')}>
                <input
                  type="text"
                  value={form.pickupContact}
                  onChange={e => setForm({ ...form, pickupContact: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label={t('createOrderPage.fields.phone')}>
                <input
                  type="text"
                  value={form.pickupPhone}
                  onChange={e => setForm({ ...form, pickupPhone: e.target.value })}
                  className="input"
                />
              </Field>
            </div>
          </div>
        </FormSection>

        {/* Section: Dropoff */}
        <FormSection number="2" title={t('createOrderPage.sections.dropoff')} icon={<MapPin size={16} />} color="#27ae60">
          <div className="grid grid-cols-1 gap-3">
            <Field label={t('createOrderPage.fields.dropoffAddress')} required>
              <input
                type="text"
                value={form.dropoffAddress}
                onChange={e => setForm({ ...form, dropoffAddress: e.target.value })}
                placeholder={t('createOrderPage.fields.dropoffAddressPlaceholder')}
                className="input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t('createOrderPage.fields.recipientName')} required>
                <input
                  type="text"
                  value={form.dropoffName}
                  onChange={e => setForm({ ...form, dropoffName: e.target.value })}
                  placeholder={t('createOrderPage.fields.recipientNamePlaceholder')}
                  className="input"
                />
              </Field>
              <Field label={t('createOrderPage.fields.recipientPhone')} required>
                <input
                  type="text"
                  value={form.dropoffPhone}
                  onChange={e => setForm({ ...form, dropoffPhone: e.target.value })}
                  placeholder="+996 ..."
                  className="input"
                />
              </Field>
            </div>
          </div>
        </FormSection>

        {/* Section: Cargo */}
        <FormSection number="3" title={t('createOrderPage.sections.cargo')} icon={<Package size={16} />}>
          <div className="grid grid-cols-1 gap-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label={t('createOrderPage.fields.cargoType')}>
                <select
                  value={form.cargoType}
                  onChange={e => setForm({ ...form, cargoType: e.target.value })}
                  className="input"
                >
                  <option value="">{t('createOrderPage.fields.cargoTypePlaceholder')}</option>
                  {cargoTypeOptions.map(opt => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </Field>
              <Field label={t('createOrderPage.fields.itemValue')} hint={t('createOrderPage.fields.itemValueHint')}>
                <input
                  type="text"
                  value={form.itemValue}
                  onChange={e => setForm({ ...form, itemValue: e.target.value })}
                  placeholder="0"
                  className="input"
                />
              </Field>
            </div>
            <Field label={t('createOrderPage.fields.comment')}>
              <textarea
                value={form.comment}
                onChange={e => setForm({ ...form, comment: e.target.value })}
                rows={2}
                placeholder={t('createOrderPage.fields.commentPlaceholder')}
                className="input resize-none"
              />
            </Field>
          </div>
        </FormSection>

        {/* Section: Tariff */}
        <FormSection number="4" title={t('createOrderPage.sections.tariff')} icon={<Zap size={16} />}>
          <div className="grid grid-cols-3 gap-3">
            {tariffs.map(tf => (
              <TariffCard
                key={tf.id}
                tariff={tf}
                selected={tariff === tf.id}
                onClick={() => setTariff(tf.id)}
              />
            ))}
          </div>
        </FormSection>

        {/* Section: Options */}
        <FormSection number="5" title={t('createOrderPage.sections.extra')} icon={<ShieldCheck size={16} />}>
          <div className="grid grid-cols-1 gap-2">
            <OptionToggle
              icon={<ShieldCheck size={14} />}
              title={t('createOrderPage.options.pinTitle')}
              description={t('createOrderPage.options.pinDescription')}
              value={requirePin}
              onChange={setRequirePin}
              badge={t('createOrderPage.options.pinBadge')}
            />
            <OptionToggle
              icon={<ShieldCheck size={14} />}
              title={t('createOrderPage.options.insuranceTitle')}
              description={t('createOrderPage.options.insuranceDescription')}
              value={insurance}
              onChange={setInsurance}
              price={t('createOrderPage.options.insurancePrice')}
            />
          </div>
        </FormSection>
      </div>

      {/* Right: Sticky preview */}
      <div className="sticky top-24 space-y-4">
        {/* Preview map */}
        <div className="rounded-3xl bg-white border border-surface-border overflow-hidden">
          <div className="p-4 border-b border-surface-border">
            <div className="text-xs text-ink-medium mb-0.5">{t('createOrderPage.preview.eyebrow')}</div>
            <div className="text-sm font-bold text-ink">{t('createOrderPage.preview.title')}</div>
          </div>

          <div className="relative h-40 map-grid overflow-hidden">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 0 40 Q 40 45, 80 50 T 100 55" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" fill="none" />
              <path d="M 30 0 Q 30 40, 55 60 T 60 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" fill="none" />
            </svg>

            {/* Point A - always visible */}
            <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: '25%', top: '35%' }}>
              <div className="w-8 h-8 rounded-full bg-brand shadow-md flex items-center justify-center text-ink text-[11px] font-bold border-2 border-white">A</div>
              <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-brand" />
            </div>

            {/* Point B - appears when address entered */}
            <AnimatePresence>
              {distance > 0 && (
                <>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -translate-x-1/2 -translate-y-full"
                    style={{ left: '75%', top: '70%' }}
                  >
                    <div className="w-8 h-8 rounded-full bg-state-success shadow-md flex items-center justify-center text-white text-[11px] font-bold border-2 border-white">B</div>
                    <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-state-success" />
                  </motion.div>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.path
                      d="M 25 32 Q 50 40, 75 65"
                      stroke="#f5ca49"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                      strokeDasharray="1.5 1.5"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8 }}
                    />
                  </svg>
                </>
              )}
            </AnimatePresence>

            {!distance && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-6">
                  <div className="text-[11px] text-ink-medium">
                    {t('createOrderPage.preview.emptyStateLine1')}<br/>
                    {t('createOrderPage.preview.emptyStateLine2')}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Price breakdown */}
        <div className="rounded-3xl bg-white border border-surface-border p-5">
          <div className="text-xs text-ink-medium mb-3 font-semibold uppercase tracking-wider">
            {t('createOrderPage.priceBreakdown.title')}
          </div>

          {distance > 0 ? (
            <>
              <div className="space-y-2 mb-3">
                <PriceRow label={t('createOrderPage.priceBreakdown.baseRate', { tariff: t(`data:tariffs.${activeTariff.id}.label`) })} value={`${basePrice} ${t('data:units.som')}`} />
                <PriceRow label={t('createOrderPage.priceBreakdown.distanceLabel', { distance })} value={`${distancePrice} ${t('data:units.som')}`} />
                {insurance && <PriceRow label={t('createOrderPage.priceBreakdown.insurance')} value={`${insurancePrice} ${t('data:units.som')}`} />}
              </div>
              <div className="pt-3 border-t border-surface-border">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-ink">{t('createOrderPage.priceBreakdown.total')}</span>
                  <div className="flex items-baseline gap-1">
                    <motion.span
                      key={total}
                      initial={{ scale: 1.2, color: '#f5ca49' }}
                      animate={{ scale: 1, color: '#1a1a1a' }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl font-bold text-ink tabular-nums"
                    >
                      {total}
                    </motion.span>
                    <span className="text-sm text-ink-medium font-semibold">{t('data:units.som')}</span>
                  </div>
                </div>
                <div className="text-[11px] text-ink-medium mt-1">
                  {t('createOrderPage.priceBreakdown.debitNote')}
                </div>
              </div>

              {/* Balance check */}
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-surface-soft px-3 py-2">
                <Wallet size={14} className="text-ink-medium" />
                <div className="flex-1 text-[11px] text-ink-medium">{t('createOrderPage.priceBreakdown.balanceAfterLabel')}</div>
                <div className="text-xs font-bold text-ink tabular-nums">
                  {(partner.balance - total).toLocaleString('ru-RU')} {t('data:units.som')}
                </div>
              </div>
            </>
          ) : (
            <div className="text-xs text-ink-medium italic py-2">
              {t('createOrderPage.priceBreakdown.emptyState')}
            </div>
          )}
        </div>

        {/* Estimate */}
        {distance > 0 && (
          <div className="rounded-2xl bg-brand-bg border border-brand/30 p-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={14} className="text-brand-dark" />
              <span className="text-xs font-bold text-ink">{t('createOrderPage.estimate.couriersNearby')}</span>
            </div>
            <div className="text-[11px] text-ink-medium">
              {t('createOrderPage.estimate.assignTime')}
            </div>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleCreate}
          disabled={!canCreate || creating}
          className="w-full h-14 rounded-2xl bg-brand text-ink font-bold text-base hover:bg-brand-dark disabled:bg-surface-soft disabled:text-ink-light disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 relative overflow-hidden"
        >
          {creating ? (
            <>
              <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
              {t('createOrderPage.submit.creating')}
            </>
          ) : (
            <>
              {t('createOrderPage.submit.create')}
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>

      <style jsx="true">{`
        .input {
          width: 100%;
          height: 42px;
          padding: 0 14px;
          border-radius: 12px;
          border: 1px solid #eee;
          background: white;
          font-size: 14px;
          color: #1a1a1a;
          outline: none;
          transition: all 0.15s;
          font-family: inherit;
        }
        .input:focus {
          border-color: #f5ca49;
          background: #fffaeb;
        }
        textarea.input {
          height: auto;
          padding: 10px 14px;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}

// ─── Success screen ───
function OrderCreatedSuccess({ onDone, total }) {
  const { t } = useTranslation('partner');
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="mx-auto w-24 h-24 rounded-full bg-state-success flex items-center justify-center mb-6 relative"
        >
          <span className="absolute inset-0 rounded-full bg-state-success/30 animate-ping" />
          <motion.svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M5 12l5 5L20 7"
              stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            />
          </motion.svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-ink mb-2"
        >
          {t('createOrderPage.success.title')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-ink-medium mb-6"
        >
          {t('createOrderPage.success.description')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-white border border-surface-border p-4 mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-ink-medium">{t('createOrderPage.success.orderId')}</span>
            <span className="font-mono text-xs font-semibold text-ink">ORD-24892</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-ink-medium">{t('createOrderPage.success.debited')}</span>
            <span className="text-sm font-bold text-ink">{total} {t('data:units.som')}</span>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={onDone}
          className="w-full h-12 rounded-xl bg-ink text-white font-semibold text-sm hover:bg-ink-soft transition-colors"
        >
          {t('createOrderPage.success.goToOrder')}
        </motion.button>
      </div>
    </div>
  );
}

// ─── Reusable pieces ───
function FormSection({ number, title, icon, color = '#666', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-white border border-surface-border p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-surface-soft flex items-center justify-center text-[11px] font-bold text-ink-medium">
          {number}
        </div>
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center"
          style={{ background: `${color}15`, color }}
        >
          {icon}
        </div>
        <h3 className="text-base font-bold text-ink">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        <label className="text-xs font-semibold text-ink-medium">{label}</label>
        {required && <span className="text-[10px] text-state-error font-semibold">*</span>}
        {hint && <span className="text-[10px] text-ink-light">· {hint}</span>}
      </div>
      {children}
    </div>
  );
}

function TariffCard({ tariff, selected, onClick }) {
  const { t } = useTranslation('partner');
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border-2 p-4 text-left transition-all ${
        selected
          ? 'border-brand bg-brand-bg'
          : 'border-surface-border bg-white hover:border-brand/40'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="text-sm font-bold text-ink">{t(`data:tariffs.${tariff.id}.label`)}</div>
        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
          selected ? 'border-brand-dark bg-brand-dark' : 'border-surface-border'
        }`}>
          {selected && <Check size={10} className="text-white" strokeWidth={3} />}
        </div>
      </div>
      <div className="flex items-center gap-1 text-[11px] text-ink-medium mb-2">
        <Clock size={10} />
        {t(`data:tariffs.${tariff.id}.time`)}
      </div>
      <div className="text-lg font-bold text-ink">
        {t('createOrderPage.tariffCard.fromPrice')} {tariff.basePrice} <span className="text-xs text-ink-medium font-semibold">{t('data:units.som')}</span>
      </div>
    </button>
  );
}

function OptionToggle({ icon, title, description, value, onChange, badge, price }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`flex items-start gap-3 p-3 rounded-2xl border-2 transition-all text-left ${
        value ? 'border-brand bg-brand-bg' : 'border-surface-border bg-white hover:border-brand/40'
      }`}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
        value ? 'bg-brand text-ink' : 'bg-surface-soft text-ink-medium'
      }`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-bold text-ink">{title}</span>
          {price && <span className="text-[10px] font-semibold text-ink-medium">{price}</span>}
        </div>
        <div className="text-[11px] text-ink-medium leading-relaxed">{description}</div>
        {badge && (
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-brand-dark bg-brand/20 px-2 py-0.5 rounded">
            {badge}
          </div>
        )}
      </div>
      <div className={`w-10 h-6 rounded-full transition-colors flex-shrink-0 flex items-center px-0.5 ${
        value ? 'bg-brand-dark justify-end' : 'bg-surface-border justify-start'
      }`}>
        <div className="w-5 h-5 rounded-full bg-white" />
      </div>
    </button>
  );
}

function PriceRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-ink-medium">{label}</span>
      <span className="font-semibold text-ink tabular-nums">{value}</span>
    </div>
  );
}
