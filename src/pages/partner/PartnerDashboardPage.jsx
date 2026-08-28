import React from 'react';
import { motion } from 'framer-motion';
import {
  Package, Clock, TrendingUp, CheckCircle2, Wallet,
  ArrowUpRight, PlusCircle, Code, ChevronRight,
  Zap, MapPin
} from 'lucide-react';
import { partner, partnerStats, partnerOrders } from '../../mocks/data';

// Local status detail (partner-facing labels)
const STATUS_MAP = {
  accepted:    { label: 'Курьер назначен',    color: '#2d9cdb' },
  to_pickup:   { label: 'Курьер едет к нам',  color: '#2d9cdb' },
  at_pickup:   { label: 'Курьер на точке',    color: '#f2994a' },
  picked_up:   { label: 'Товар в пути',       color: '#f5ca49' },
  to_dropoff:  { label: 'Едет к получателю',  color: '#f5ca49' },
  at_dropoff:  { label: 'У получателя',       color: '#f2994a' },
  delivered:   { label: 'Доставлено',         color: '#27ae60' },
  cancelled:   { label: 'Отменён',            color: '#eb5757' },
};

export default function PartnerDashboardPage({ onNav }) {
  const activeOrders = partnerOrders.filter(o => !['delivered', 'cancelled'].includes(o.status));
  const recentDelivered = partnerOrders.filter(o => o.status === 'delivered').slice(0, 4);

  return (
    <div className="space-y-5">
      {/* Welcome + CTA */}
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-3xl bg-gradient-to-br from-ink to-ink-soft p-6 text-white relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-brand/15 blur-2xl" />
          <div className="absolute -right-2 -bottom-8 w-32 h-32 rounded-full bg-brand/10 blur-xl" />

          <div className="relative">
            <div className="text-xs text-white/60 mb-1">Добро пожаловать,</div>
            <h1 className="text-2xl font-bold mb-4">{partner.contact.split(' ')[0]}!</h1>

            <div className="grid grid-cols-3 gap-6 mb-6">
              <HeroStat label="Сегодня заказов" value={partnerStats.todayOrders} />
              <HeroStat label="За неделю" value={partnerStats.weekOrders} />
              <HeroStat label="Успешно доставлено" value={`${partnerStats.successRate}%`} highlight />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onNav?.('create')}
                className="h-11 px-5 rounded-xl bg-brand text-ink font-bold text-sm flex items-center gap-2 hover:bg-brand-dark transition-colors"
              >
                <PlusCircle size={16} />
                Создать заказ
              </button>
              <button
                onClick={() => onNav?.('orders')}
                className="h-11 px-5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-colors"
              >
                Все заказы
              </button>
            </div>
          </div>
        </div>

        {/* Right column: quick stats */}
        <div className="space-y-4">
          <StatCard
            icon={Clock}
            title="Среднее время доставки"
            value={partnerStats.avgDeliveryTime}
            unit="мин"
            trend="-5%"
            trendUp
            caption="быстрее, чем в июле"
          />
          <StatCard
            icon={Wallet}
            title="Сэкономлено за месяц"
            value={partnerStats.monthlySavings}
            unit="сом"
            trend="+18%"
            trendUp
            caption="против своего курьера"
            highlight
          />
        </div>
      </div>

      {/* Active orders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-ink-medium mb-0.5">В работе прямо сейчас</div>
            <div className="text-lg font-bold text-ink">
              Активные заказы <span className="text-ink-medium font-normal">· {activeOrders.length}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {activeOrders.map((order, i) => (
            <ActiveOrderCard key={order.id} order={order} onClick={() => onNav?.('orders', order.id)} index={i} />
          ))}
        </div>
      </div>

      {/* Recent delivered + API sample */}
      <div className="grid grid-cols-3 gap-5">
        {/* Recent delivered */}
        <div className="col-span-2 rounded-3xl bg-white border border-surface-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-ink-medium mb-0.5">Успешные доставки</div>
              <div className="text-lg font-bold text-ink">Последние завершённые</div>
            </div>
            <button
              onClick={() => onNav?.('orders')}
              className="text-xs font-semibold text-brand-dark flex items-center gap-1"
            >
              Все
              <ArrowUpRight size={12} />
            </button>
          </div>

          <div className="rounded-2xl overflow-hidden border border-surface-border">
            <table className="w-full text-sm">
              <thead className="bg-surface-soft">
                <tr>
                  <Th>ID</Th>
                  <Th>Получатель</Th>
                  <Th>Курьер</Th>
                  <Th align="right">Стоимость</Th>
                  <Th align="right">Время</Th>
                </tr>
              </thead>
              <tbody>
                {recentDelivered.map((o, i) => (
                  <tr
                    key={o.id}
                    onClick={() => onNav?.('orders', o.id)}
                    className={`cursor-pointer hover:bg-surface-soft transition-colors ${
                      i < recentDelivered.length - 1 ? 'border-b border-surface-border' : ''
                    }`}
                  >
                    <Td><span className="font-mono text-xs text-ink-medium">{o.id}</span></Td>
                    <Td>
                      <div className="text-sm font-semibold text-ink">{o.recipient.name}</div>
                      <div className="text-[11px] text-ink-medium truncate max-w-[180px]">{o.recipient.address}</div>
                    </Td>
                    <Td>
                      <div className="text-xs text-ink">{o.courier.name}</div>
                      <div className="text-[10px] text-ink-medium">★ {o.courier.rating}</div>
                    </Td>
                    <Td align="right"><span className="font-semibold text-ink tabular-nums">{o.cost} с</span></Td>
                    <Td align="right"><span className="text-xs text-ink-medium">{o.deliveredAt}</span></Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* API sample */}
        <div className="rounded-3xl bg-ink text-white p-5 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <Code size={16} className="text-brand" />
            <div className="text-sm font-bold text-white">API интеграция</div>
          </div>
          <div className="text-xs text-white/60 mb-4">
            Автоматизируйте создание заказов из вашей CRM или сайта.
          </div>

          {/* Code block */}
          <div className="rounded-xl bg-black/50 p-3 font-mono text-[10px] leading-relaxed mb-4 overflow-hidden">
            <div className="text-white/40">// POST /v1/orders</div>
            <div><span className="text-brand">const</span> order = <span className="text-brand">await</span> ayda.orders.create({'{'}</div>
            <div className="pl-3"><span className="text-[#a5d6a7]">pickup</span>: {'{'} address: <span className="text-[#ffb74d]">"..."</span> {'}'},</div>
            <div className="pl-3"><span className="text-[#a5d6a7]">dropoff</span>: {'{'} address: <span className="text-[#ffb74d]">"..."</span> {'}'},</div>
            <div className="pl-3"><span className="text-[#a5d6a7]">tariff</span>: <span className="text-[#ffb74d]">"standard"</span></div>
            <div>{'}'});</div>
          </div>

          <button
            onClick={() => onNav?.('api')}
            className="w-full h-10 rounded-xl bg-brand text-ink text-xs font-bold hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
          >
            Открыть документацию
            <ArrowUpRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HeroStat ───
function HeroStat({ label, value, highlight }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-1">{label}</div>
      <div className={`text-3xl font-bold tabular-nums ${highlight ? 'text-brand' : 'text-white'}`}>
        {value}
      </div>
    </div>
  );
}

// ─── StatCard ───
function StatCard({ icon: Icon, title, value, unit, trend, trendUp, caption, highlight }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`rounded-2xl p-4 border transition-all ${
        highlight
          ? 'bg-brand border-brand-dark'
          : 'bg-white border-surface-border hover:border-brand/40'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
          highlight ? 'bg-ink text-brand' : 'bg-surface-soft text-ink-medium'
        }`}>
          <Icon size={14} />
        </div>
        {trend && (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
            highlight ? 'bg-ink/10 text-ink' : 'bg-state-success/10 text-state-success'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <div className={`text-[10px] mb-1 ${highlight ? 'text-ink/70' : 'text-ink-medium'} font-medium`}>{title}</div>
      <div className="flex items-baseline gap-1">
        <span className={`text-xl font-bold tabular-nums ${highlight ? 'text-ink' : 'text-ink'}`}>
          {typeof value === 'number' && value > 999 ? value.toLocaleString('ru-RU') : value}
        </span>
        {unit && <span className={`text-xs font-semibold ${highlight ? 'text-ink/70' : 'text-ink-medium'}`}>{unit}</span>}
      </div>
      {caption && (
        <div className={`text-[10px] mt-1 ${highlight ? 'text-ink/50' : 'text-ink-light'}`}>{caption}</div>
      )}
    </motion.div>
  );
}

// ─── Active order card ───
function ActiveOrderCard({ order, onClick, index }) {
  const status = STATUS_MAP[order.status];
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -2 }}
      className="rounded-3xl bg-white border border-surface-border hover:border-brand p-4 text-left transition-all group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: status.color }}
          />
          <span className="text-[11px] font-semibold" style={{ color: status.color }}>
            {status.label}
          </span>
        </div>
        <span className="text-[10px] font-mono text-ink-light">{order.id}</span>
      </div>

      <div className="mb-3">
        <div className="text-sm font-bold text-ink truncate">{order.recipient.name}</div>
        <div className="text-[11px] text-ink-medium truncate">{order.recipient.address}</div>
      </div>

      <div className="pt-3 border-t border-surface-border grid grid-cols-3 gap-2">
        <MiniStat label="Курьер" value={order.courier?.name.split(' ')[0] || '—'} />
        <MiniStat label="ETA" value={order.eta} />
        <MiniStat label="Сумма" value={`${order.cost} с`} bold />
      </div>
    </motion.button>
  );
}

function MiniStat({ label, value, bold }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-ink-light font-semibold">{label}</div>
      <div className={`text-xs text-ink truncate ${bold ? 'font-bold' : 'font-medium'}`}>{value}</div>
    </div>
  );
}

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
