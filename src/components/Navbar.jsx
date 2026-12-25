import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { SPRING_SNAPPY, EASE_EDITORIAL } from './MotionPrimitives';
import Tooltip from './Tooltip';

const NAV_ITEMS = [
  { to: '/', label: 'Recipes', end: true },
  { to: '/pantry', label: 'Pantry Match' },
  { to: '/moods', label: 'Moods' },
  { to: '/quick', label: 'Quick Recipes' },
  { to: '/planner', label: 'Meal Planner' }
];

export default function Navbar() {
  const { isDark, toggleTheme, user } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const isSavedPage = location.pathname === '/saved';
  const isHelpPage = location.pathname === '/help';

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link to="/" className="inline-flex items-center gap-2.5 text-primary shrink-0 group">
          <motion.span
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_SNAPPY}
            className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 4.5c0-1 .8-1.5.8-2.5M13.5 4.5c0-1 .8-1.5.8-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4 11.5h13a1 1 0 0 1 1 1v1.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-1.5a1 1 0 0 1 1-1Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M18 12.5h2.5a1 1 0 0 1 0 2H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M8 8.5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </motion.span>
          <span className="font-headline text-2xl font-bold tracking-tight text-on-surface">Crave</span>
        </Link>

        {/* Desktop Primary Nav with Spring Shared-Element Active Underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  active ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="crave-nav-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-primary"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Action Icons with Instant Hover Tooltips */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Single Light/Dark Curtain Theme Toggle with Spring Icon Swap */}
          <Tooltip label={isDark ? 'Light Mode' : 'Dark Mode'}>
            <motion.button
              id="crave-theme-toggle"
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING_SNAPPY}
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ opacity: 0, rotate: -70, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 70, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  {isDark ? 'light_mode' : 'dark_mode'}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </Tooltip>

          {/* Saved Button as Icon Only */}
          <Tooltip label="Saved Recipes">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }} transition={SPRING_SNAPPY}>
              <Link
                id="crave-saved-icon-btn"
                to="/saved"
                aria-label="Saved recipes"
                aria-current={isSavedPage ? 'page' : undefined}
                className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${
                  isSavedPage
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {isSavedPage ? 'bookmark' : 'bookmark_border'}
                </span>
              </Link>
            </motion.div>
          </Tooltip>

          {/* Help Icon */}
          <Tooltip label="Help" className="hidden sm:inline-flex">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }} transition={SPRING_SNAPPY}>
              <Link
                to="/help"
                aria-label="Help and how to use"
                className={`w-10 h-10 rounded-full inline-flex items-center justify-center ${
                  isHelpPage
                    ? 'bg-secondary-container border border-secondary text-on-secondary-container'
                    : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">help</span>
              </Link>
            </motion.div>
          </Tooltip>

          {/* Login / Profile Icon */}
          <Tooltip label={user ? `Profile (${user.name})` : 'Sign In'}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }} transition={SPRING_SNAPPY}>
              <Link
                to={user ? '/profile' : '/login'}
                aria-label={user ? `Profile (${user.name})` : 'Sign in'}
                className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center hover:opacity-90"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {user ? 'person' : 'login'}
                </span>
              </Link>
            </motion.div>
          </Tooltip>

          {/* Mobile & Tablet Menu Button (<1024px) */}
          <Tooltip label={drawerOpen ? 'Close Menu' : 'Menu'} className="lg:hidden">
            <motion.button
              id="crave-mobile-menu-btn"
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setDrawerOpen((o) => !o)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                {drawerOpen ? 'close' : 'menu'}
              </span>
            </motion.button>
          </Tooltip>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Drawer with Smooth Height Animation */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="crave-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden border-t border-outline-variant bg-surface-container-lowest"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-base opacity-60" aria-hidden="true">
                    chevron_right
                  </span>
                </NavLink>
              ))}
              <div className="my-1 border-t border-outline-variant" />
              <div className="grid grid-cols-3 gap-2 pt-1">
                <Link
                  to="/grocery"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface"
                >
                  <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">shopping_bag</span>
                  <span>Grocery</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface"
                >
                  <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">person</span>
                  <span>Profile</span>
                </Link>
                <Link
                  to="/help"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface"
                >
                  <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">help</span>
                  <span>Help</span>
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
