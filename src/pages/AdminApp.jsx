import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AdminLayout from '../components/AdminLayout';
import DashboardPage from './admin/DashboardPage';
import ScootersPage from './admin/ScootersPage';
import StationsPage from './admin/StationsPage';

const PAGE_COMPONENTS = {
  dashboard: DashboardPage,
  scooters: ScootersPage,
  stations: StationsPage,
};

export default function AdminApp() {
  const { t } = useTranslation('admin');
  const [active, setActive] = useState('dashboard');
  const Page = PAGE_COMPONENTS[active];

  return (
    <AdminLayout
      active={active}
      onNav={setActive}
      pageTitle={t(`app.${active}.title`)}
      pageSubtitle={t(`app.${active}.subtitle`)}
    >
      <Page />
    </AdminLayout>
  );
}
