import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { loadSettings, updateSettings } from '../../services/settingsService';

export function AppLayout({ searchItems = [] }) {
  const [collapsed, setCollapsed] = useState(() => Boolean(loadSettings().sidebarCollapsed));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isFullBleed =
    location.pathname.startsWith('/playground') || location.pathname.startsWith('/dsa/');

  const handleToggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      updateSettings((s) => ({ ...s, sidebarCollapsed: next }));
      return next;
    });
  };

  return (
    <div className="app-shell">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={handleToggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className={`app-main ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <Header onOpenMobileNav={() => setMobileOpen(true)} searchItems={searchItems} />
        <main className={`app-content ${isFullBleed ? 'full-bleed' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
