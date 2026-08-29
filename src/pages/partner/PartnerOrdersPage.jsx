import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Package, ArrowLeft, MapPin, Phone, MessageCircle, Copy,
  ExternalLink, Ban, Clock, Star, ShieldCheck, ChevronRight,
  Check, Circle
} from 'lucide-react';
import { partnerOrders, orderTimeline } from '../../mocks/data';

const STATUS_STYLE = {
  accepted:    { color: '#2d9cdb', bg: 'rgba(45, 156, 219, 0.1)' },
  to_pickup:   { color: '#2d9cdb', bg: 'rgba(45, 156, 219, 0.1)' },
  at_pickup:   { color: '#f2994a', bg: 'rgba(242, 153, 74, 0.1)' },
  picked_up:   { color: '#f5ca49', bg: 'rgba(245, 202, 73, 0.15)' },
  to_dropoff:  { color: '#f5ca49', bg: 'rgba(245, 202, 73, 0.15)' },
  at_dropoff:  { color: '#f2994a', bg: 'rgba(242, 153, 74, 0.1)' },
  delivered:   { color: '#27ae60', bg: 'rgba(39, 174, 96, 0.1)' },
  cancelled:   { color: '#eb5757', bg: 'rgba(235, 87, 87, 0.1)' },
};

export default function PartnerOrdersPage({ initialOrderId, onNav }) {
  const { t } = useTranslation('partner');
  const [selectedId, setSelectedId] = useState(initialOrderId || null);
  const [filter, setFilter] = useState('all');

  const selected = partnerOrders.find(o => o.id === selectedId);

  if (selected) {
    return <OrderDetail order={selected} onBack={() => setSelectedId(null)} />;
  }

  const filtered = filter === 'all'
    ? partnerOrders
    : filter === 'active'
    ? partnerOrders.filter(o => !['delivered', 'cancelled'].includes(o.status))
    : partnerOrders.filter(o => o.status === filter);

  const counts = {
    all: partnerOrders.length,
    active: partnerOrders.filter(o => !['delivered', 'cancelled'].includes(o.status)).length,
    delivered: partnerOrders.filter(o => o.status === 'delivered').length,
    cancelled: partnerOrders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FilterTab active={filter === 'all'} onClick={() => setFilter('all')} count={counts.all}>{t('ordersPage.filters.all')}</FilterTab>
          <FilterTab active={filter === 'active'} onClick={() => setFilter('active')} count={counts.active} color="#f5ca49">{t('ordersPage.filters.active')}</FilterTab>
          <FilterTab active={filter === 'delivered'} onClick={() => setFilter('delivered')} count={counts.delivered} color="#27ae60">{t('ordersPage.filters.delivered')}</FilterTab>
          <FilterTab active={filter === 'cancelled'} onClick={() => setFilter('cancelled')} count={counts.cancelled} color="#eb5757">{t('ordersPage.filters.cancelled')}</FilterTab>
        </div>

        <button
          onClick={() => onNav?.('create')}
          className="h-9 px-4 rounded-xl bg-brand text-ink text-xs font-bold hover:bg-brand-dark transition-colors flex items-center gap-1.5"
        >
          {t('ordersPage.newOrder')}
        </button>
      </div>

      {/* Orders table */}
      <div className="rounded-3xl bg-white border border-surface-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface-soft border-b border-surface-border">
            <tr>
              <Th>{t('ordersPage.table.idTime')}</Th>
              <Th>{t('ordersPage.table.recipient')}</Th>
              <Th>{t('ordersPage.table.courier')}</Th>
              <Th>{t('ordersPage.table.status')}</Th>
              <Th>{t('ordersPage.table.tariff')}</Th>
              <Th align="right">{t('ordersPage.table.cost')}</Th>
              <Th align="right"></Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => {
              const style = STATUS_STYLE[o.status];
              return (
                <motion.tr
                  key={o.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => setSelectedId(o.id)}
                  className={`cursor-pointer hover:bg-surface-soft transition-colors ${
                    i < filtered.length - 1 ? 'border-b border-surface-border' : ''
                  }`}
                >
                  <Td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-brand-bg flex items-center justify-center">
                        <Package size={14} className="text-brand-dark" />
                      </div>
                      <div>
                        <div className="font-mono text-xs font-semibold text-ink">{o.id}</div>
                        <div className="text-[11px] text-ink-medium">{o.createdAt}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <div className="text-sm font-semibold text-ink">{o.recipient.name}</div>
                    <div className="text-[11px] text-ink-medium truncate max-w-[200px]">{o.recipient.address}</div>
                  </Td>
                  <Td>
                    {o.courier ? (
                      <>
                        <div className="text-xs text-ink">{o.courier.name}</div>
                        <div className="text-[10px] text-ink-medium flex items-center gap-0.5">
                          <Star size={9} className="text-brand-dark" fill="currentColor" />
                          {o.courier.rating}
                        </div>
                      </>
                    ) : (
                      <span className="text-xs text-ink-light italic">—</span>
                    )}
                  </Td>
                  <Td>
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-1 rounded-md"
                      style={{ background: style.bg, color: style.color }}
                    >
                      {!['delivered', 'cancelled'].includes(o.status) && (
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: style.color }} />
                      )}
                      {t(`data:orderStatuses.${o.status}.short`)}
                    </span>
                  </Td>
                  <Td>
                    <span className="text-xs font-semibold text-ink">{t(`data:tariffs.${o.tariffId}.label`)}</span>
                  </Td>
                  <Td align="right">
                    <span className="font-semibold text-ink tabular-nums">{o.cost} {t('data:units.som')}</span>
                  </Td>
                  <Td align="right">
                    <ChevronRight size={16} className="text-ink-light inline" />
                  </Td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Order Detail ───
function OrderDetail({ order, onBack }) {
  const { t } = useTranslation('partner');
  const style = STATUS_STYLE[order.status];
  const isActive = !['delivered', 'cancelled'].includes(order.status);
  const [copied, setCopied] = useState(false);
  const etaText = order.etaMinutes != null ? t('data:relativeTime.min', { value: order.etaMinutes }) : '—';

  const copyTracking = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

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
              <h1 className="text-2xl font-bold text-ink font-mono">{order.id}</h1>
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md"
                style={{ background: style.bg, color: style.color }}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: style.color }} />
                )}
                {t(`data:orderStatuses.${order.status}.label`)}
              </span>
            </div>
            <div className="text-sm text-ink-medium mt-0.5">
              {t('ordersPage.detail.createdAtLine', { time: order.createdAt, tariff: t(`data:tariffs.${order.tariffId}.label`) })}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isActive && order.status !== 'accepted' && (
            <button className="h-10 px-4 rounded-xl border border-surface-border text-sm font-semibold text-ink hover:bg-surface-soft transition-colors flex items-center gap-2">
              <MessageCircle size={14} />
              {t('ordersPage.detail.contactSupport')}
            </button>
          )}
          {order.status === 'accepted' && (
            <button className="h-10 px-4 rounded-xl bg-state-error/10 text-state-error text-sm font-semibold hover:bg-state-error/20 transition-colors flex items-center gap-2">
              <Ban size={14} />
              {t('ordersPage.detail.cancelOrder')}
            </button>
          )}
        </div>
      </div>

      {/* Grid: map + side */}
      <div className="grid grid-cols-3 gap-5">
        {/* Left: map with route */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-surface-border">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">{t('ordersPage.detail.realtime')}</div>
              <div className="text-lg font-bold text-ink">{t('ordersPage.detail.routeTitle')}</div>
            </div>
            {isActive && (
              <div className="flex items-center gap-2 text-xs">
                <Clock size={12} className="text-ink-medium" />
                <span className="font-semibold text-ink">{t('ordersPage.detail.etaLabel')} {etaText}</span>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="relative aspect-[16/10] map-grid overflow-hidden">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 0 30 Q 30 32, 55 40 T 100 45" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
              <path d="M 20 0 Q 22 30, 40 50 T 45 100" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
              <path d="M 0 70 Q 40 68, 70 75 T 100 78" stroke="rgba(0,0,0,0.06)" strokeWidth="0.6" fill="none" />
            </svg>

            {/* Route */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d="M 25 30 Q 45 40, 70 65"
                stroke="#f5ca49"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray="1.5 1.5"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
            </svg>

            {/* Point A */}
            <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: '25%', top: '30%' }}>
              <div className="w-10 h-10 rounded-full bg-brand shadow-lg border-2 border-white flex items-center justify-center text-ink font-bold text-sm">A</div>
              <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-3 h-3 rotate-45 bg-brand" />
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <div className="bg-white shadow-md rounded-lg px-2 py-1 text-[10px] font-semibold text-ink">
                  {t('ordersPage.detail.pointA')}
                </div>
              </div>
            </div>

            {/* Point B */}
            <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: '72%', top: '68%' }}>
              <div className="w-10 h-10 rounded-full bg-state-success shadow-lg border-2 border-white flex items-center justify-center text-white font-bold text-sm">B</div>
              <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-3 h-3 rotate-45 bg-state-success" />
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <div className="bg-white shadow-md rounded-lg px-2 py-1 text-[10px] font-semibold text-ink">
                  {t('ordersPage.detail.pointB')}
                </div>
              </div>
            </div>

            {/* Courier position (in middle of route) */}
            {isActive && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: 'spring' }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: '48%', top: '48%' }}
              >
                <div className="relative">
                  <span className="absolute inset-0 w-9 h-9 rounded-full bg-state-info/30 animate-ping" />
                  <div className="relative w-9 h-9 rounded-full bg-state-info border-4 border-white shadow-lg flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Route info */}
          <div className="p-4 border-t border-surface-border bg-surface-soft/50 grid grid-cols-3 gap-3">
            <MapInfoStat label={t('ordersPage.detail.distanceLabel')} value={t('ordersPage.detail.distanceValue', { value: order.distance })} />
            <MapInfoStat label={t('ordersPage.detail.etaLabel')} value={etaText} />
            <MapInfoStat label={t('ordersPage.detail.costLabel')} value={`${order.cost} ${t('data:units.som')}`} />
          </div>
        </div>

        {/* Right: side panels */}
        <div className="space-y-4">
          {/* Public tracking link */}
          <div className="rounded-3xl bg-gradient-to-br from-ink to-ink-soft p-5 text-white relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-brand/15 blur-xl" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <ExternalLink size={14} className="text-brand" />
                <div className="text-xs font-semibold uppercase tracking-wider text-white/80">{t('ordersPage.detail.publicTracking')}</div>
              </div>
              <div className="text-[11px] text-white/60 mb-3">
                {t('ordersPage.detail.publicTrackingDesc')}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 rounded-lg bg-black/40 px-3 py-2 font-mono text-[11px] text-brand overflow-hidden">
                  {order.trackingUrl}
                </div>
                <button
                  onClick={copyTracking}
                  className="w-9 h-9 rounded-lg bg-brand text-ink flex items-center justify-center hover:bg-brand-dark transition-colors"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>

          {/* Courier card */}
          {order.courier && (
            <div className="rounded-3xl bg-white border border-surface-border p-5">
              <div className="text-xs font-semibold text-ink-medium mb-3 uppercase tracking-wider">
                {t('ordersPage.detail.courierTitle')}
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand flex items-center justify-center text-ink font-bold text-sm">
                  {order.courier.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">{order.courier.name}</div>
                  <div className="flex items-center gap-1 text-xs text-ink-medium">
                    <Star size={11} className="text-brand-dark" fill="currentColor" />
                    <span>{order.courier.rating}</span>
                    <span className="text-ink-light">·</span>
                    <span>{order.courier.phone}</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="h-10 rounded-xl bg-state-success/10 text-state-success text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-state-success/20 transition-colors">
                  <Phone size={12} />
                  {t('ordersPage.detail.call')}
                </button>
                <button className="h-10 rounded-xl bg-ink/5 text-ink text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-ink/10 transition-colors">
                  <MessageCircle size={12} />
                  {t('ordersPage.detail.message')}
                </button>
              </div>
            </div>
          )}

          {/* Recipient */}
          <div className="rounded-3xl bg-white border border-surface-border p-5">
            <div className="text-xs font-semibold text-ink-medium mb-3 uppercase tracking-wider">
              {t('ordersPage.detail.recipientTitle')}
            </div>
            <div className="text-sm font-bold text-ink">{order.recipient.name}</div>
            <div className="text-xs text-ink-medium mt-0.5">{order.recipient.phone}</div>
            <div className="mt-3 pt-3 border-t border-surface-border">
              <div className="text-xs text-ink-medium mb-1 flex items-center gap-1">
                <MapPin size={11} />
                {t('ordersPage.detail.deliveryAddress')}
              </div>
              <div className="text-xs text-ink">{order.recipient.address}</div>
            </div>
            {order.hasPin && (
              <div className="mt-3 pt-3 border-t border-surface-border">
                <div className="flex items-center gap-2 text-xs">
                  <ShieldCheck size={12} className="text-brand-dark" />
                  <span className="text-ink-medium">{t('ordersPage.detail.recipientPin')}</span>
                  <span className="ml-auto font-mono font-bold text-ink text-sm bg-brand-bg px-2 py-0.5 rounded">4821</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      {order.status !== 'cancelled' && (
        <div className="rounded-3xl bg-white border border-surface-border p-6">
          <div className="mb-5">
            <div className="text-xs text-ink-medium mb-0.5">{t('ordersPage.detail.timelineEyebrow')}</div>
            <div className="text-lg font-bold text-ink">{t('ordersPage.detail.timelineTitle')}</div>
          </div>

          <div className="relative">
            {orderTimeline.map((event, i) => (
              <TimelineItem
                key={event.status}
                event={event}
                isLast={i === orderTimeline.length - 1}
                index={i}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Timeline Item ───
function TimelineItem({ event, isLast, index }) {
  const { t } = useTranslation('partner');
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex gap-4 relative"
    >
      {/* Vertical line */}
      {!isLast && (
        <div className={`absolute left-3 top-8 bottom-0 w-px ${
          event.done ? 'bg-state-success' : 'bg-surface-border'
        }`} style={{ height: 'calc(100% - 8px)' }} />
      )}

      {/* Dot */}
      <div className="flex-shrink-0 pt-1 relative z-10">
        {event.done ? (
          event.active ? (
            <div className="w-6 h-6 rounded-full bg-brand flex items-center justify-center relative">
              <span className="absolute inset-0 rounded-full bg-brand/40 animate-ping" />
              <Circle size={10} className="text-ink relative z-10" fill="currentColor" />
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-state-success flex items-center justify-center">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )
        ) : (
          <div className="w-6 h-6 rounded-full border-2 border-surface-border bg-white" />
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-6 ${event.active ? '' : ''}`}>
        <div className="flex items-center justify-between">
          <div className={`text-sm font-semibold ${event.done ? 'text-ink' : 'text-ink-light'}`}>
            {t(`data:timeline.${event.status}.label`)}
          </div>
          {event.time && (
            <div className="text-[11px] font-mono text-ink-medium">{event.time}</div>
          )}
        </div>
        {event.actor && (
          <div className="text-[11px] text-ink-medium mt-0.5">
            {event.actor}
          </div>
        )}
        {event.active && (
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-brand-dark bg-brand/20 px-2 py-0.5 rounded">
            {t('ordersPage.detail.inProgress')}
          </div>
        )}
      </div>
    </motion.div>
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

function MapInfoStat({ label, value }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-ink-light font-semibold">{label}</div>
      <div className="text-sm font-bold text-ink tabular-nums">{value}</div>
    </div>
  );
}
