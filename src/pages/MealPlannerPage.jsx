import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RECIPES, getRecipeBySlug } from '../data/recipes';
import { useApp } from '../context/AppContext';
import Tooltip from '../components/Tooltip';

export default function MealPlannerPage() {
  const { user, mealPlan, updateMealSlot, addMealSlot, removeMealSlot, addMultipleGroceryItems } = useApp();
  const navigate = useNavigate();
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null); // "dayIdx-slotIdx"
  const [addingDay, setAddingDay] = useState(null);
  const isUnlocked = Boolean(user) || previewUnlocked;

  const handleSendWeekToGrocery = () => {
    const allIngredients = [];
    mealPlan.forEach((day) => {
      day.slots.forEach((slot) => {
        const rec = getRecipeBySlug(slot.slug);
        if (rec && rec.ingredients) {
          allIngredients.push(...rec.ingredients.slice(0, 4));
        }
      });
    });
    addMultipleGroceryItems(allIngredients);
    navigate('/grocery');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-primary uppercase tracking-wide">
          {isUnlocked ? 'Week of Dec 28 · Signed in' : 'Account required'}
        </span>
        {!user && (
          <button
            type="button"
            onClick={() => setPreviewUnlocked((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              {previewUnlocked ? 'lock' : 'lock_open'}
            </span>
            <span>{previewUnlocked ? 'Preview locked' : 'Preview unlocked'}</span>
          </button>
        )}
      </div>

      {!isUnlocked ? (
        <section className="max-w-2xl mx-auto w-full bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 text-center flex flex-col items-center gap-4 my-4">
          <span className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">calendar_month</span>
          </span>
          <h1 className="font-headline text-3xl font-bold text-on-surface">
            Sign in to unlock your weekly meal planner
          </h1>
          <p className="text-base text-on-surface-variant">
            Schedule your weekly foods, drinks, and weekend bakes, and automatically build a synced grocery list once you sign in.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">login</span>
              <span>Sign in to plan</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Explore recipes
            </Link>
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-3xl sm:text-4xl font-bold text-on-surface">
                Weekly Meal Planner
              </h1>
              <p className="text-sm text-on-surface-variant">
                Click any dish to cook, or tap the swap icon to change a meal for any of your 29 recipes.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSendWeekToGrocery}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90 self-start cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">shopping_bag</span>
              <span>Send to Grocery List</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mealPlan.map((col, dIdx) => (
              <article
                key={col.day}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                  <h2 className="text-base font-semibold text-on-surface">{col.day}</h2>
                  <span className="font-mono text-xs text-primary">{col.tag}</span>
                </div>
                {col.slots.length === 0 && addingDay !== dIdx && (
                  <p className="text-xs text-on-surface-variant">No meals planned yet.</p>
                )}
                {col.slots.map((slot, sIdx) => {
                  const rec = getRecipeBySlug(slot.slug);
                  const slotKey = `${dIdx}-${sIdx}`;
                  const isEditing = editingSlot === slotKey;
                  return (
                    <div key={slotKey} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-medium text-secondary">{slot.label}</span>
                        <div className="flex items-center gap-0.5">
                          <Tooltip label={isEditing ? 'Done' : 'Swap recipe'}>
                            <button
                              type="button"
                              onClick={() => setEditingSlot(isEditing ? null : slotKey)}
                              aria-label={`Swap ${slot.label} on ${col.day}`}
                              className="w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-low cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                {isEditing ? 'check' : 'swap_horiz'}
                              </span>
                            </button>
                          </Tooltip>
                          <Tooltip label="Remove meal">
                            <button
                              type="button"
                              onClick={() => removeMealSlot(dIdx, sIdx)}
                              aria-label={`Remove ${slot.label} on ${col.day}`}
                              className="w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-low cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-sm" aria-hidden="true">close</span>
                            </button>
                          </Tooltip>
                        </div>
                      </div>

                      {isEditing ? (
                        <select
                          value={slot.slug}
                          onChange={(e) => {
                            updateMealSlot(dIdx, sIdx, e.target.value);
                            setEditingSlot(null);
                          }}
                          className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-2.5 py-1.5 text-xs text-on-surface focus:border-primary focus:outline-none"
                        >
                          {RECIPES.map((r) => (
                            <option key={r.slug} value={r.slug}>
                              {r.title}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <Link
                          to={`/recipe/${rec.slug}`}
                          state={{ fromLabel: 'Meal Planner', fromPath: '/planner' }}
                          className="text-sm font-medium text-on-surface hover:text-primary"
                        >
                          {rec.title}
                        </Link>
                      )}
                    </div>
                  );
                })}
                {addingDay === dIdx ? (
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        addMealSlot(dIdx, e.target.value);
                        setAddingDay(null);
                      }
                    }}
                    className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-2.5 py-1.5 text-xs text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="">Choose a recipe…</option>
                    {RECIPES.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAddingDay(dIdx)}
                    className="mt-auto inline-flex items-center justify-center gap-1 rounded-full border border-outline-variant px-3 py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">add</span>
                    <span>Add meal</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
