import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  TerminalSquare,
  Code2,
  Menu,
} from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CartoonBuddy } from '../common/CartoonBuddy';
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

      {/* Responsive Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav d-lg-none" aria-label="Mobile quick navigation">
        <NavLink to="/" end className={({ isActive }) => `mobile-bottom-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={19} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/learn" className={({ isActive }) => `mobile-bottom-link ${isActive ? 'active' : ''}`}>
          <BookOpen size={19} />
          <span>Learn</span>
        </NavLink>
        <NavLink to="/playground" className={({ isActive }) => `mobile-bottom-link ${isActive ? 'active' : ''}`}>
          <TerminalSquare size={19} />
          <span>Code</span>
        </NavLink>
        <NavLink to="/dsa" className={({ isActive }) => `mobile-bottom-link ${isActive ? 'active' : ''}`}>
          <Code2 size={19} />
          <span>DSA</span>
        </NavLink>
        <button
          type="button"
          className="mobile-bottom-link"
          onClick={() => setMobileOpen(true)}
          aria-label="Open full navigation menu"
        >
          <Menu size={19} />
          <span>More</span>
        </button>
      </nav>

      <CartoonBuddy />
    </div>
  );
}
