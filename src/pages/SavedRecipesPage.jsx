import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { RECIPES } from '../data/recipes';
import { useApp } from '../context/AppContext';
import RecipeCard from '../components/RecipeCard';

export default function SavedRecipesPage() {
  const { user, savedSlugs } = useApp();
  const [previewUnlocked, setPreviewUnlocked] = useState(false);

  const isUnlocked = Boolean(user) || previewUnlocked;
  const savedRecipes = useMemo(
    () => RECIPES.filter((r) => savedSlugs.includes(r.slug)),
    [savedSlugs]
  );

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-primary uppercase tracking-wide">
          {isUnlocked ? 'Signed in · Personal Recipe Box' : 'Account required'}
        </span>
        {!user && (
          <button
            type="button"
            onClick={() => setPreviewUnlocked((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              {previewUnlocked ? 'lock' : 'lock_open'}
            </span>
            <span>{previewUnlocked ? 'Preview locked' : 'Preview unlocked'}</span>
          </button>
        )}
      </div>

      {!isUnlocked ? (
        <section className="crave-fade-up max-w-2xl mx-auto w-full bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 text-center flex flex-col items-center gap-4 my-4">
          <span className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">bookmark</span>
          </span>
          <h1 className="font-headline text-3xl font-bold text-on-surface">
            Sign in to view your saved recipes
          </h1>
          <p className="text-base text-on-surface-variant">
            Keep all your favorite Pakistani, Chinese, pasta, drink, and baking recipes organized in one personal cookbook.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">login</span>
              <span>Sign in to Crave</span>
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
        <section className="crave-fade-up flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-3xl sm:text-4xl font-bold text-on-surface">
                Saved Recipes
              </h1>
              <p className="text-sm text-on-surface-variant">
                {savedRecipes.length} bookmarked {savedRecipes.length === 1 ? 'recipe' : 'recipes'} ready to cook anytime.
              </p>
            </div>
            <Link
              to="/planner"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold self-start"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">calendar_month</span>
              <span>Open Meal Planner</span>
            </Link>
          </div>

          {savedRecipes.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-on-surface-variant">
                You haven’t saved any recipes yet. Open any recipe and click the bookmark button to save it here.
              </p>
              <Link to="/" className="px-5 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold">
                Browse recipes
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {savedRecipes.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} fromLabel="Saved Recipes" fromPath="/saved" />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
