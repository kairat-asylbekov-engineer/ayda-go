import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PartnerLayout from '../components/PartnerLayout';
import PartnerDashboardPage from './partner/PartnerDashboardPage';
import PartnerOrdersPage from './partner/PartnerOrdersPage';
import CreateOrderPage from './partner/CreateOrderPage';
import PartnerBalancePage from './partner/PartnerBalancePage';

export default function PartnerApp() {
  const { t } = useTranslation('partner');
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
      pageTitle={t(`app.${active}.title`)}
      pageSubtitle={t(`app.${active}.subtitle`)}
    >
      {renderPage()}
    </PartnerLayout>
  );
}
