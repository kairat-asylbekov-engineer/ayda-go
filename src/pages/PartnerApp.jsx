import React, { useState } from 'react';
import PartnerLayout from '../components/PartnerLayout';
import PartnerDashboardPage from './partner/PartnerDashboardPage';
import PartnerOrdersPage from './partner/PartnerOrdersPage';
import CreateOrderPage from './partner/CreateOrderPage';
import PartnerBalancePage from './partner/PartnerBalancePage';

const PAGES = {
  dashboard: { title: 'Обзор', subtitle: 'Партнёрский кабинет · Zoomart' },
  orders:    { title: 'Мои заказы', subtitle: 'Flow 15 · Мониторинг заказов' },
  create:    { title: 'Создать заказ', subtitle: 'Flow 14 · Новая доставка' },
  balance:   { title: 'Баланс и платежи', subtitle: 'Пополнение и история' },
};

export default function PartnerApp() {
  const [active, setActive] = useState('dashboard');
  const [orderIdContext, setOrderIdContext] = useState(null);

  const handleNav = (target, context) => {
    setActive(target);
    if (target === 'orders' && context) {
      setOrderIdContext(context);
    } else {
      setOrderIdContext(null);
    }
  };

  const renderPage = () => {
    switch (active) {
      case 'dashboard':
        return <PartnerDashboardPage onNav={handleNav} />;
      case 'orders':
        return <PartnerOrdersPage initialOrderId={orderIdContext} onNav={handleNav} />;
      case 'create':
        return <CreateOrderPage onNav={handleNav} />;
      case 'balance':
        return <PartnerBalancePage />;
      default:
        return null;
    }
  };

  return (
    <PartnerLayout
      active={active}
      onNav={handleNav}
      pageTitle={PAGES[active].title}
      pageSubtitle={PAGES[active].subtitle}
    >
      {renderPage()}
    </PartnerLayout>
  );
}
