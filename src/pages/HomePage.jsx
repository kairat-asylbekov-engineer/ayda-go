import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, Monitor, Users, ArrowRight, Check, Clock } from 'lucide-react';

const prototypes = [
  {
    id: 'courier',
    title: 'Мобильное приложение курьера',
    subtitle: 'Flow 2 + Flow 3',
    description: 'Управление скутером, карта станций замены, сканирование QR, замена аккумулятора с антифродом.',
    icon: Smartphone,
    status: 'ready',
    href: '/courier',
    tags: ['Flutter → веб-демо', 'Mobile 390×844'],
  },
  {
    id: 'delivery',
    title: 'Режим «Работа» — доставка',
    subtitle: 'Flow 5',
    description: 'Приём заказов, движение по маршруту с картой, фото товара и PIN получателя.',
    icon: Smartphone,
    status: 'ready',
    href: '/courier/work',
    tags: ['Flutter → веб-демо', 'Mobile 390×844'],
  },
  {
    id: 'admin',
    title: 'Веб-админка Ayda Go',
    subtitle: 'Flow 7 + Flow 9 + Flow 10',
    description: 'Дашборд, курьеры, скутеры с GPS-трекингом, мониторинг станций замены аккумуляторов.',
    icon: Monitor,
    status: 'ready',
    href: '/admin',
    tags: ['Desktop'],
  },
  {
    id: 'partner',
    title: 'Партнёрский кабинет',
    subtitle: 'Flow 14 + Flow 15 + Flow 16',
    description: 'Создание заказов доставки, мониторинг активных заказов с картой и timeline, пополнение баланса.',
    icon: Users,
    status: 'ready',
    href: '/partner',
    tags: ['Desktop', 'От лица партнёра Zoomart'],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-soft">
      {/* Header */}
      <div className="bg-white border-b border-surface-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Ayda Go" className="h-10" />
          </div>
          <div className="text-xs text-ink-medium">
            Прототипы · Genesis Hub
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-bg border border-brand/30 px-3 py-1 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-dark" />
            <span className="text-[11px] font-semibold text-ink uppercase tracking-wider">Интерактивные прототипы</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            Как будет работать <br/>
            <span className="bg-brand px-2 rounded-lg">платформа Ayda Go</span>
          </h1>
          <p className="text-ink-medium text-lg max-w-2xl">
            Кликабельные прототипы на моковых данных. Мобильное приложение курьера — mobile-first, админка и партнёрский кабинет — desktop.
          </p>
        </motion.div>
      </div>

      {/* Prototypes list */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prototypes.map((proto, i) => (
            <PrototypeCard key={proto.id} proto={proto} index={i} />
          ))}
        </div>
      </div>

      <div className="text-center pb-8 text-xs text-ink-light">
        Genesis Hub · 2026
      </div>
    </div>
  );
}

function PrototypeCard({ proto, index }) {
  const Icon = proto.icon;
  const isReady = proto.status === 'ready';

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={isReady ? { y: -2 } : {}}
      className={`relative rounded-3xl bg-white border p-6 h-full transition-all ${
        isReady
          ? 'border-surface-border hover:border-brand hover:shadow-lg cursor-pointer'
          : 'border-surface-border opacity-70'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
          isReady ? 'bg-brand' : 'bg-surface-soft'
        }`}>
          <Icon size={22} className={isReady ? 'text-ink' : 'text-ink-light'} />
        </div>
        {isReady ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-state-success bg-state-success/10 px-2.5 py-1 rounded-full">
            <Check size={12} />
            Готов
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-medium bg-surface-soft px-2.5 py-1 rounded-full">
            <Clock size={12} />
            В очереди
          </span>
        )}
      </div>

      <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-light mb-1">
        {proto.subtitle}
      </div>
      <h3 className="text-lg font-bold text-ink mb-2">{proto.title}</h3>
      <p className="text-sm text-ink-medium leading-relaxed mb-4">{proto.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {proto.tags.map(t => (
            <span key={t} className="text-[10px] font-medium text-ink-medium bg-surface-soft px-2 py-1 rounded-md">
              {t}
            </span>
          ))}
        </div>
        {isReady && (
          <div className="flex items-center gap-1 text-xs font-semibold text-ink">
            Открыть
            <ArrowRight size={14} />
          </div>
        )}
      </div>
    </motion.div>
  );

  return isReady ? <Link to={proto.href}>{inner}</Link> : inner;
}
