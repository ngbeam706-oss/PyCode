import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  TerminalSquare,
  Code2,
  Bug,
  FolderCode,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn Python', icon: BookOpen },
  { to: '/playground', label: 'Code Playground', icon: TerminalSquare },
  { to: '/dsa', label: 'DSA Practice', icon: Code2 },
  { to: '/debugging', label: 'Debugging Lab', icon: Bug },
  { to: '/workspace', label: 'My Workspace', icon: FolderCode },
  { to: '/progress', label: 'My Progress', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop d-lg-none"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar-brand">
          <NavLink to="/" className="sidebar-brand-link" onClick={onCloseMobile}>
            <img src="/favicon.svg" alt="" width="28" height="28" style={{ flexShrink: 0 }} />
            {!collapsed && <span>PythonLab</span>}
          </NavLink>
          <button
            type="button"
            className="pl-btn pl-btn-ghost pl-btn-sm d-none d-lg-inline-flex"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            style={{ padding: 6 }}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
          <button
            type="button"
            className="pl-btn pl-btn-ghost pl-btn-sm d-lg-none"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            style={{ padding: 6 }}
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} style={{ flexShrink: 0 }} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="sidebar-footer d-flex align-items-center gap-2">
            <img
              src="/assets/illustrations/hero-mascot.jpg"
              alt=""
              width="34"
              height="34"
              style={{ borderRadius: 10, objectFit: 'cover', border: '1px solid var(--color-border)', flexShrink: 0 }}
            />
            <div className="min-w-0">
              <div style={{ fontWeight: 700, color: 'var(--color-text)' }}>Local-First Runtime</div>
              <div className="text-truncate">Pyodide · IndexedDB</div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
