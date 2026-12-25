import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RECIPES } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import { SPRING_SNAPPY, EASE_EDITORIAL, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const MOODS = [
  { id: 'cozy', label: 'Cozy & warm', icon: 'local_fire_department' },
  { id: 'fresh', label: 'Light & fresh', icon: 'wb_sunny' },
  { id: 'energy', label: 'Quick energy', icon: 'bolt' },
  { id: 'sweet', label: 'Sweet treat', icon: 'cake' }
];

export default function MoodRecommenderPage() {
  const [selectedMood, setSelectedMood] = useState('cozy');

  const matchedRecipes = useMemo(
    () => RECIPES.filter((r) => r.moods.includes(selectedMood)).slice(0, 6),
    [selectedMood]
  );

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            How are you feeling today?
          </h1>
          <p className="text-base text-on-surface-variant">
            Select a mood for matched foods, drinks, and baked treats.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {MOODS.map((mood) => {
            const active = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedMood(mood.id)}
                className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border cursor-pointer transition-colors ${
                  active
                    ? 'border-secondary text-on-secondary-container'
                    : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="crave-mood-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-secondary-container"
                  />
                )}
                <span className="relative z-10 material-symbols-outlined text-lg" aria-hidden="true">
                  {mood.icon}
                </span>
                <span className="relative z-10">{mood.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.section
          key={selectedMood}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
        >
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {matchedRecipes.map((recipe) => (
              <StaggerItem key={recipe.slug} className="h-full">
                <RecipeCard recipe={recipe} fromLabel="Moods" fromPath="/moods" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
