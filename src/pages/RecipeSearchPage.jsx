import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { RECIPES } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import { SPRING_SNAPPY, EASE_EDITORIAL, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const TABS = [
  { id: 'foods', label: 'Foods', icon: 'restaurant', heading: 'Pakistani, Chinese & Global Foods' },
  { id: 'drinks', label: 'Drinks', icon: 'local_bar', heading: 'Pakistani, Chinese & Global Drinks' },
  { id: 'baking', label: 'Baking', icon: 'cake', heading: 'Cakes, Pastries & Sweets' }
];

export default function RecipeSearchPage() {
  const [activeTab, setActiveTab] = useState('foods');
  const [query, setQuery] = useState('');

  const featuredRecipes = useMemo(() => RECIPES.filter((r) => r.featured), []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return RECIPES.filter((r) => {
      const hay = `${r.title} ${r.subtitle} ${r.shortDesc} ${r.badge} ${r.ingredients.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const tabRecipes = useMemo(
    () => featuredRecipes.filter((r) => r.category === activeTab),
    [featuredRecipes, activeTab]
  );

  const activeTabInfo = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      {/* Hero Search + Spring-Gliding Foods / Drinks / Baking Tabs */}
      <section className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 sm:p-7 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
              What are you craving today?
            </h1>
            <p className="text-base text-on-surface-variant">
              Search Pakistani, Chinese, famous pasta, drink, and baking recipes — every dish comes with complete beginner-friendly steps.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Foods, Drinks, and Baking"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container-lowest border border-outline-variant shrink-0 w-full sm:w-auto justify-between sm:justify-start"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (query) setQuery('');
                  }}
                  className={`relative flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
                    selected ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="crave-category-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10 material-symbols-outlined text-base" aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Search Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          role="search"
          className="flex flex-col sm:flex-row sm:items-center gap-2 p-2 sm:pl-4 bg-surface-container-lowest border border-outline-variant rounded-2xl sm:rounded-full focus-within:border-primary"
        >
          <div className="flex items-center gap-2 flex-1 min-w-0 px-2 sm:px-0">
            <span className="material-symbols-outlined text-on-surface-variant text-xl" aria-hidden="true">
              search
            </span>
            <input
              id="web-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search recipes"
              placeholder="Search biryani, nihari, alfredo pasta, chow mein, mango lassi, lava cake..."
              className="w-full bg-transparent border-none focus:outline-none text-sm text-on-surface placeholder:text-on-surface-variant"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-4 py-2 rounded-full text-xs font-semibold text-primary hover:bg-surface-container-low cursor-pointer"
            >
              Clear
            </button>
          )}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90 shrink-0 cursor-pointer"
          >
            Find recipes
          </motion.button>
        </form>

        {/* Quick Planner Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { to: '/moods', icon: 'mood', title: 'Mood Planner', desc: 'Pairings by how you feel', accent: 'bg-secondary-container text-on-secondary-container' },
            { to: '/pantry', icon: 'kitchen', title: 'Ingredients Planner', desc: 'Cook with what you have', accent: 'bg-surface-variant text-primary' },
            { to: '/quick', icon: 'bolt', title: 'Quick Recipes', desc: 'Ready in 5–15 minutes', accent: 'bg-surface-variant text-primary' }
          ].map((tool) => (
            <motion.div key={tool.to} whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }} transition={SPRING_SNAPPY}>
              <Link
                to={tool.to}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center gap-3.5 hover:border-primary/40"
              >
                <span className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${tool.accent}`}>
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">{tool.icon}</span>
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-on-surface">{tool.title}</span>
                  <span className="text-xs text-on-surface-variant">{tool.desc}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Smooth Animated Search Results OR Active Category Panel */}
      <AnimatePresence mode="wait">
        {searchResults ? (
          <motion.section
            key={`search-${query.trim().toLowerCase()}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Search results for “{query.trim()}”
              </h2>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                {searchResults.length} matching {searchResults.length === 1 ? 'recipe' : 'recipes'}
              </span>
            </div>
            {searchResults.length === 0 ? (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
                <p className="text-sm text-on-surface-variant">
                  No recipes matched “{query.trim()}”. Try searching “biryani”, “nihari”, “alfredo”, “chow mein”, “mango”, or “lava cake”.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold cursor-pointer"
                >
                  Show all recipes
                </button>
              </div>
            ) : (
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {searchResults.map((recipe) => (
                  <StaggerItem key={recipe.slug} className="h-full">
                    <RecipeCard recipe={recipe} fromLabel="Recipes" fromPath="/" />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            )}
          </motion.section>
        ) : (
          <motion.section
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                {activeTabInfo.heading}
              </h2>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                {tabRecipes.length} featured {activeTab === 'drinks' ? 'drinks' : activeTab === 'baking' ? 'bakes & sweets' : 'dishes'}
              </span>
            </div>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {tabRecipes.map((recipe) => (
                <StaggerItem key={recipe.slug} className="h-full">
                  <RecipeCard recipe={recipe} fromLabel="Recipes" fromPath="/" />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
