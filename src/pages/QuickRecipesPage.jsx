import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RECIPES } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import { SPRING_SNAPPY, EASE_EDITORIAL, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

export default function QuickRecipesPage() {
  const [filter, setFilter] = useState('all');

  const quickRecipes = useMemo(() => RECIPES.filter((r) => r.quick), []);
  const visible = useMemo(
    () => (filter === 'all' ? quickRecipes : quickRecipes.filter((r) => r.category === filter)),
    [quickRecipes, filter]
  );

  const filters = [
    { id: 'all', label: `All (${quickRecipes.length})` },
    { id: 'foods', label: 'Foods' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'baking', label: 'Baking' }
  ];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Quick Recipes (5–15 min)
          </h1>
          <p className="text-base text-on-surface-variant">
            Fast meals, refreshing drinks, and rapid treats when you are short on time.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer transition-colors ${
                  active
                    ? 'border-primary text-on-primary'
                    : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="crave-quick-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.section
          key={filter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
        >
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visible.map((recipe) => (
              <StaggerItem key={recipe.slug} className="h-full">
                <RecipeCard recipe={recipe} fromLabel="Quick Recipes" fromPath="/quick" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
