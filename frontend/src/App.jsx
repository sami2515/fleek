import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import LiveChats from './pages/LiveChats';
import Orders from './pages/Orders';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/chats" replace />} />
          <Route path="chats" element={<LiveChats />} />
          <Route path="orders" element={<Orders />} />
          <Route path="settings" element={<Settings />} />
          <Route path="stock" element={<div className="flex h-full items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm m-6">Stock Management Module Coming Soon</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
