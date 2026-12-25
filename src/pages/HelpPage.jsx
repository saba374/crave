import React from 'react';
import { Link } from 'react-router-dom';

export default function HelpPage() {
  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="crave-fade-up bg-surface-container-low border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-2">
        <div className="inline-flex items-center gap-1.5 text-primary">
          <span className="material-symbols-outlined text-lg" aria-hidden="true">help</span>
          <span className="text-sm font-semibold">Help &amp; User Guide</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
          How to use Crave
        </h1>
        <p className="text-base text-on-surface-variant max-w-2xl">
          Everything you need to discover Pakistani, Chinese, pasta, drink, and baking recipes, match your pantry, and plan your week on this website.
        </p>
      </section>

      <section className="crave-fade-up grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-variant text-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">travel_explore</span>
              </span>
              <h2 className="text-lg font-semibold text-on-surface">1. Search Any Recipe or World Cuisine</h2>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Browse Foods, Drinks, and Baking to explore Pakistani classics (Biryani, Nihari, Karahi, Seekh Kabab, Mint Margarita), Chinese favorites (Kung Pao, Chow Mein, Egg Fried Rice), famous pastas, and desserts — or search live across all categories.
            </p>
          </div>
          <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline self-start">
            <span>Explore recipes</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </Link>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-variant text-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">kitchen</span>
              </span>
              <h2 className="text-lg font-semibold text-on-surface">2. Match What’s in Your Pantry</h2>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Open Pantry Match and start typing ingredients you already have — autocomplete suggests spices, produce, and pantry staples as you type, then scores matching recipes live.
            </p>
          </div>
          <Link to="/pantry" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline self-start">
            <span>Open Pantry Match</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </Link>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">timer</span>
              </span>
              <h2 className="text-lg font-semibold text-on-surface">3. Moods, Quick Recipes &amp; Beginner Guides</h2>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Pick your mood for curated pairings, browse 5–15 minute Quick Recipes, and open any dish for full beginner step-by-step instructions, ingredient checklists, and a live kitchen timer.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/moods" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              <span>Try Moods</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </Link>
            <Link to="/quick" className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline">
              <span>Quick Recipes</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-variant text-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">bookmark</span>
              </span>
              <h2 className="text-lg font-semibold text-on-surface">4. Saved Recipes, Meal Planner &amp; Theme</h2>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Sign in to bookmark your favorite recipes, schedule weekly meals into your Grocery List, and switch between Light and Dark mode anytime using the moon/sun button in the top bar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/planner" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              <span>Meal Planner</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </Link>
            <Link to="/grocery" className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline">
              <span>Grocery List</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
