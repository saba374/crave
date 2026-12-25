import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { getRecipeBySlug } from '../data/recipes';
import { useApp } from '../context/AppContext';
import Tooltip from '../components/Tooltip';

const PRESETS = [5, 10, 15, 25];
const RING_CIRCUMFERENCE = 169.646;

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  const rounded = Math.round(n * 100) / 100;
  const fracMap = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4', 0.33: '1/3', 0.67: '2/3' };
  const whole = Math.floor(rounded);
  const dec = Math.round((rounded - whole) * 100) / 100;
  if (fracMap[dec]) return whole > 0 ? `${whole} ${fracMap[dec]}` : fracMap[dec];
  return String(rounded);
}

function scaleIngredient(text, factor) {
  if (factor === 1) return text;
  // Scale fractions like 1/2, 3/4 and numbers like 2, 1.5, 600g, 250g (but skip temperatures like 180°C or 350°F or 9x13)
  return text.replace(
    /(^|[\s(+])(\d+\/\d+|\d+(?:\.\d+)?)(?=\s*(?:cups?|tbsp|tsp|g\b|kg\b|ml\b|oz\b|large|medium|small|ripe|cloves|slices|bunches|cans?|packages?|batches?|liters?|shots?|whole|bone-in|boneless|thin|green|red|fresh|pinch|sourdough|butter|salmon|chicken|eggs))/gi,
    (match, prefix, numStr) => {
      let val;
      if (numStr.includes('/')) {
        const [a, b] = numStr.split('/').map(Number);
        val = a / b;
      } else {
        val = parseFloat(numStr);
      }
      if (Number.isNaN(val)) return match;
      return prefix + formatNumber(val * factor);
    }
  );
}

export default function RecipeGuidePage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, savedSlugs, toggleSaveRecipe, addMultipleGroceryItems, showToast } = useApp();

  const recipe = getRecipeBySlug(slug);
  const fromLabel = location.state?.fromLabel || 'Recipes';
  const fromPath = location.state?.fromPath || '/';

  const [totalSeconds, setTotalSeconds] = useState((recipe.mins || 10) * 60);
  const [remaining, setRemaining] = useState((recipe.mins || 10) * 60);
  const [running, setRunning] = useState(false);
  const [checkedIngs, setCheckedIngs] = useState({});
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const secs = (recipe.mins || 10) * 60;
    setTotalSeconds(secs);
    setRemaining(secs);
    setRunning(false);
    setCheckedIngs({});
    setScale(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [recipe.slug, recipe.mins]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          showToast(`Timer finished for ${recipe.title}!`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, recipe.title, showToast]);

  const scaledIngredients = useMemo(
    () => recipe.ingredients.map((ing) => scaleIngredient(ing, scale)),
    [recipe.ingredients, scale]
  );

  const isSaved = savedSlugs.includes(recipe.slug);
  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  const progress = totalSeconds > 0 ? Math.max(0, Math.min(1, remaining / totalSeconds)) : 0;
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  const handleBookmark = () => {
    if (!user) {
      showToast(`Sign in to save "${recipe.title}" to your Recipe Box.`);
      navigate('/login');
      return;
    }
    toggleSaveRecipe(recipe.slug, recipe.title);
  };

  const handleAddUncheckedToGrocery = () => {
    const unchecked = scaledIngredients.filter((_, idx) => !checkedIngs[idx]);
    if (!unchecked.length) {
      showToast('All ingredients are already checked off!');
      return;
    }
    addMultipleGroceryItems(unchecked);
  };

  const applyPreset = (mins) => {
    setRunning(false);
    setTotalSeconds(mins * 60);
    setRemaining(mins * 60);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* Top Action Bar with Smart Back Pill + Print + Save */}
      <div className="no-print flex items-center justify-between gap-3">
        <button
          id="crave-back-btn"
          type="button"
          onClick={() => navigate(fromPath)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container hover:border-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_back</span>
          <span>Back to {fromLabel}</span>
        </button>

        <div className="flex items-center gap-2">
          <Tooltip label="Print Recipe">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print recipe"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">print</span>
            </button>
          </Tooltip>

          <Tooltip label={isSaved ? 'Remove from Saved' : 'Save Recipe'}>
            <button
              type="button"
              onClick={handleBookmark}
              aria-label={isSaved ? 'Remove from saved recipes' : 'Save recipe'}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer ${
                isSaved
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-low border-outline-variant text-on-surface hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                {isSaved ? 'bookmark' : 'bookmark_border'}
              </span>
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save recipe'}</span>
            </button>
          </Tooltip>
        </div>
      </div>

      {/* Main 2-Column Cooking Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
        {/* Left: Recipe Hero & Full Beginner Steps */}
        <div className="flex flex-col gap-6">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/3] w-full bg-surface-container-low">
              <img
                src={recipe.img}
                alt={recipe.title}
                width="800"
                height="600"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2.5">
              <span className="text-xs font-semibold text-secondary">
                Beginner recipe guide · {recipe.meta}
              </span>
              <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface">
                {recipe.title}
              </h1>
              <p className="text-sm text-on-surface-variant leading-relaxed">{recipe.desc}</p>
            </div>
          </article>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Step-by-step instructions
              </h2>
              <span className="font-mono text-xs text-on-surface-variant">
                {recipe.steps.length} steps
              </span>
            </div>

            <ol className="flex flex-col gap-4">
              {recipe.steps.map((step, i) => (
                <li key={i} className="crave-step-item flex gap-3.5 items-start">
                  <span className="w-7 h-7 rounded-full bg-surface-variant text-primary font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {i + 1}
                  </span>
                  <p className="text-base text-on-surface leading-relaxed max-w-[65ch]">{step}</p>
                </li>
              ))}
            </ol>

            {recipe.tip && (
              <div
                id="crave-beginner-tip"
                className="mt-2 p-4 rounded-xl bg-surface-container-low border border-outline-variant flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-secondary text-xl shrink-0 mt-0.5" aria-hidden="true">
                  tips_and_updates
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-secondary">Beginner tip</span>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{recipe.tip}</p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Sticky Live Kitchen Timer + Scalable Ingredient Checklist */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
          <section className="no-print bg-surface-container-low border border-primary rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
                  timer
                </span>
                <h2 className="text-lg font-semibold text-on-surface">Kitchen timer</h2>
              </div>
              <span className="text-xs font-medium text-on-surface-variant">
                {remaining === 0 ? 'Done' : running ? 'Running' : 'Ready'}
              </span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 shrink-0 inline-flex items-center justify-center">
                  <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <circle cx="32" cy="32" r="27" className="text-outline-variant" stroke="currentColor" strokeOpacity="0.35" strokeWidth="5" />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      className="text-primary transition-all duration-500"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      transform="rotate(-90 32 32)"
                    />
                  </svg>
                  <span className="material-symbols-outlined text-primary text-base absolute" aria-hidden="true">
                    timer
                  </span>
                </div>
                <span className="font-mono text-3xl font-bold text-on-surface tabular-nums">
                  {minutes}:{seconds}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (remaining === 0) applyPreset(recipe.mins || 10);
                  else setRunning((r) => !r);
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  {running ? 'pause' : 'play_arrow'}
                </span>
                <span>{running ? 'Pause' : 'Start'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRESETS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => applyPreset(m)}
                  className="px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-mono text-xs text-on-surface hover:border-primary cursor-pointer"
                >
                  {m}m
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  applyPreset(recipe.mins || 10);
                  showToast('Timer reset');
                }}
                className="ml-auto px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant text-xs font-semibold text-primary hover:bg-surface-container cursor-pointer"
              >
                Reset
              </button>
            </div>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="text-lg font-semibold text-on-surface">
                Ingredients ({recipe.ingredients.length})
              </h2>

              {/* Compact 1x / 2x Serving Scaler */}
              <div
                role="group"
                aria-label="Scale servings"
                className="no-print inline-flex items-center p-0.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-semibold"
              >
                {[1, 2].map((mult) => (
                  <button
                    key={mult}
                    type="button"
                    aria-pressed={scale === mult}
                    onClick={() => setScale(mult)}
                    className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                      scale === mult
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {mult}×
                  </button>
                ))}
              </div>
            </div>

            {scaledIngredients.map((ing, i) => {
              const checked = !!checkedIngs[i];
              return (
                <label
                  key={i}
                  className={`flex items-start gap-2.5 py-2 cursor-pointer ${
                    i < scaledIngredients.length - 1 ? 'border-b border-outline-variant' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setCheckedIngs((prev) => ({ ...prev, [i]: !prev[i] }))}
                    className="rounded text-primary mt-1 shrink-0"
                  />
                  <span
                    className={`text-sm leading-snug ${
                      checked ? 'line-through text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    {ing}
                  </span>
                </label>
              );
            })}

            <button
              id="crave-add-to-grocery-btn"
              type="button"
              onClick={handleAddUncheckedToGrocery}
              className="no-print mt-3 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-semibold text-primary hover:bg-surface-container hover:border-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                add_shopping_cart
              </span>
              <span>Add unchecked to Grocery List</span>
            </button>
          </section>
        </aside>
      </div>
    </main>
  );
}
