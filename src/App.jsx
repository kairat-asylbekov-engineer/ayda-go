import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CourierAppFlow from './pages/CourierAppFlow';
import CourierWorkFlow from './pages/CourierWorkFlow';
import AdminApp from './pages/AdminApp';
import PartnerApp from './pages/PartnerApp';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courier" element={<CourierAppFlow />} />
        <Route path="/courier/work" element={<CourierWorkFlow />} />
        <Route path="/admin" element={<AdminApp />} />
        <Route path="/partner" element={<PartnerApp />} />
      </Routes>
    </BrowserRouter>
  );
}
