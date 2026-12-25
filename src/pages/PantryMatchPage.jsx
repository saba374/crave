import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RECIPES } from '../data/recipes';
import { useApp } from '../context/AppContext';
import RecipeCard from '../components/RecipeCard';
import IngredientAutocomplete from '../components/IngredientAutocomplete';
import { SPRING_SNAPPY, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const INITIAL_PANTRY = ['Basmati rice', 'Garam masala', 'Soy sauce', 'Chaunsa mango', 'Green cardamom'];

export default function PantryMatchPage() {
  const { showToast } = useApp();
  const [pantry, setPantry] = useState(INITIAL_PANTRY);
  const [inputVal, setInputVal] = useState('');

  const addIngredient = (raw) => {
    const val = (raw ?? inputVal).trim();
    if (!val) return;
    if (pantry.some((p) => p.toLowerCase() === val.toLowerCase())) {
      showToast(`"${val}" is already in your pantry`);
      setInputVal('');
      return;
    }
    setPantry((prev) => [...prev, val]);
    setInputVal('');
    showToast(`Added "${val}" to your pantry`);
  };

  const removeIngredient = (item) => {
    setPantry((prev) => prev.filter((p) => p !== item));
  };

  const scoredRecipes = useMemo(() => {
    const featured = RECIPES.filter((r) => r.featured);
    return featured
      .map((r) => {
        const hay = `${r.title} ${r.desc} ${r.ingredients.join(' ')}`.toLowerCase();
        const hits = pantry.filter((ing) =>
          ing
            .toLowerCase()
            .split(/[\s,&]+/)
            .filter((w) => w.length > 2)
            .some((w) => hay.includes(w))
        );
        const pct = pantry.length === 0 ? 0 : Math.min(100, Math.round((hits.length / Math.min(3, pantry.length)) * 100));
        return { recipe: r, hits: hits.length, pct };
      })
      .sort((a, b) => b.pct - a.pct || b.hits - a.hits);
  }, [pantry]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="relative z-20 bg-surface-container-low border border-outline-variant rounded-2xl p-5 sm:p-7 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
              Cook &amp; mix with what you have
            </h1>
            <p className="text-base text-on-surface-variant">
              Type Pakistani, Chinese, pasta, or baking ingredients below — autocomplete suggests items as you type and ranks matching recipes live.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={() =>
              showToast(
                `Found ${scoredRecipes.filter((s) => s.hits > 0).length} matching recipes for your pantry`
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90 shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">auto_awesome</span>
            <span>Generate matches</span>
          </motion.button>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 flex flex-col gap-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addIngredient();
            }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <IngredientAutocomplete
              inputId="pantry-ingredient-input"
              value={inputVal}
              onChange={setInputVal}
              onSelect={(name) => addIngredient(name)}
              ariaLabel="Add pantry ingredient"
              placeholder="Type an ingredient (e.g., garlic, basmati rice, chicken, soy sauce, mango)..."
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-1 px-5 py-2.5 rounded-full bg-surface-container text-on-surface border border-outline-variant text-sm font-semibold hover:border-primary shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">add</span>
              <span>Add</span>
            </motion.button>
          </form>

          <div className="flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {pantry.length === 0 ? (
                <motion.span
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-on-surface-variant"
                >
                  No ingredients selected yet. Start typing above to add items.
                </motion.span>
              ) : (
                pantry.map((item) => (
                  <motion.button
                    key={item}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={SPRING_SNAPPY}
                    type="button"
                    onClick={() => removeIngredient(item)}
                    title={`Remove ${item}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-variant text-on-surface border border-outline-variant text-xs font-semibold hover:border-primary cursor-pointer"
                  >
                    <span>{item}</span>
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">close</span>
                  </motion.button>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {scoredRecipes.slice(0, 9).map(({ recipe, hits, pct }) => (
          <StaggerItem key={recipe.slug} className={`h-full ${pantry.length > 0 && hits === 0 ? 'opacity-65' : ''}`}>
            <RecipeCard
              recipe={recipe}
              fromLabel="Pantry Match"
              fromPath="/pantry"
              badgeOverride={
                pantry.length === 0
                  ? recipe.badge
                  : pct >= 60
                  ? `${pct}% match`
                  : hits > 0
                  ? `${hits} ingredient match`
                  : 'Low match'
              }
            />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </main>
  );
}
