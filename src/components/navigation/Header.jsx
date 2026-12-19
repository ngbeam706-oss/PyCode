import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Sun, Moon, SlidersHorizontal, BookMarked, Code2, Bug, BookOpen } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../common/Button';

const ROUTE_TITLES = {
  '/': 'Dashboard',
  '/learn': 'Learn Python',
  '/playground': 'Code Playground',
  '/dsa': 'DSA Practice',
  '/debugging': 'Debugging Lab',
  '/workspace': 'My Workspace',
  '/progress': 'My Progress',
  '/settings': 'Settings',
};

function getPageTitle(pathname) {
  if (ROUTE_TITLES[pathname]) return ROUTE_TITLES[pathname];
  if (pathname.startsWith('/learn/')) return 'Learn Python / Lesson';
  if (pathname.startsWith('/dsa/')) return 'DSA Practice / Problem';
  return 'PythonLab';
}

export function Header({ onOpenMobileNav, searchItems = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [openResults, setOpenResults] = useState(false);
  const searchRef = useRef(null);

  const pageTitle = getPageTitle(location.pathname);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setOpenResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered =
    query.trim().length > 0
      ? searchItems
          .filter((item) => {
            const q = query.trim().toLowerCase();
            return (
              item.title.toLowerCase().includes(q) ||
              (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
              (item.category && item.category.toLowerCase().includes(q))
            );
          })
          .slice(0, 8)
      : [];

  return (
    <header className="app-header">
      <div className="d-flex align-items-center gap-3 min-w-0">
        <Button
          variant="ghost"
          size="sm"
          className="d-lg-none"
          onClick={onOpenMobileNav}
          ariaLabel="Open navigation menu"
          style={{ padding: 6 }}
        >
          <Menu size={20} />
        </Button>
        <div className="min-w-0">
          <h1
            className="mb-0 text-truncate"
            style={{ fontSize: '1.05rem', fontWeight: 600, letterSpacing: '-0.01em' }}
          >
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2" style={{ flexShrink: 0 }}>
        <div ref={searchRef} className="position-relative d-none d-md-block" style={{ width: 260 }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search"
            className="pl-input"
            style={{ paddingLeft: 32, height: 36, fontSize: '0.84rem' }}
            placeholder="Search lessons & problems..."
            aria-label="Search lessons and coding problems"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenResults(true);
            }}
            onFocus={() => setOpenResults(true)}
          />
          {openResults && query.trim().length > 0 && (
            <div
              className="pl-card position-absolute start-0 end-0 mt-1"
              style={{ zIndex: 1050, maxHeight: 320, overflowY: 'auto', boxShadow: 'var(--shadow-lg)' }}
            >
              {filtered.length === 0 ? (
                <div className="p-3 text-muted-custom" style={{ fontSize: '0.84rem' }}>
                  No matching lessons or problems.
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon =
                    item.type === 'problem' ? Code2 : item.type === 'debug' ? Bug : BookOpen;
                  return (
                    <button
                      key={`${item.type}-${item.id}`}
                      type="button"
                      className="w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center gap-2"
                      style={{
                        color: 'var(--color-text)',
                        borderBottom: '1px solid var(--color-border)',
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        navigate(item.path);
                        setOpenResults(false);
                        setQuery('');
                      }}
                    >
                      <Icon size={15} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                      <div className="min-w-0">
                        <div className="text-truncate" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                          {item.title}
                        </div>
                        <div className="text-truncate text-muted-custom" style={{ fontSize: '0.75rem' }}>
                          {item.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          ariaLabel={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/settings')}
          ariaLabel="Editor and app preferences"
          title="Settings"
        >
          <SlidersHorizontal size={17} />
        </Button>

        <div
          className="d-none d-sm-inline-flex align-items-center gap-2 px-2 py-1"
          style={{
            borderRadius: 'var(--radius-pill)',
            backgroundColor: 'var(--color-primary-soft)',
            color: 'var(--color-primary)',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}
          title="Local browser learning workspace"
        >
          <BookMarked size={14} />
          <span>My Learning</span>
        </div>
      </div>
    </header>
  );
}
