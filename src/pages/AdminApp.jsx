import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import DashboardPage from './admin/DashboardPage';
import ScootersPage from './admin/ScootersPage';
import StationsPage from './admin/StationsPage';

const PAGES = {
  dashboard: {
    component: DashboardPage,
    title: 'Обзор системы',
    subtitle: 'Flow 7 · Дашборд',
  },
  scooters: {
    component: ScootersPage,
    title: 'Автопарк · 250 скутеров',
    subtitle: 'Flow 9 · Скутеры и GPS-трекинг',
  },
  stations: {
    component: StationsPage,
    title: 'Сеть станций замены',
    subtitle: 'Flow 10 · Мониторинг станций',
  },
};

export default function AdminApp() {
  const [active, setActive] = useState('dashboard');
  const Page = PAGES[active].component;

  return (
    <AdminLayout
      active={active}
      onNav={setActive}
      pageTitle={PAGES[active].title}
      pageSubtitle={PAGES[active].subtitle}
    >
      <Page />
    </AdminLayout>
  );
}
