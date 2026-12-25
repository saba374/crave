import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const ALL_PREFS = [
  'Pakistani & Halal',
  'Chinese & East Asian',
  'Famous Pastas',
  'Drinks & Mocktails',
  'Vegetarian',
  'Quick 15-min'
];

export default function ProfilePage() {
  const { user, signOut, preferences, togglePreference } = useApp();

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="crave-fade-up bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">person</span>
          </span>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-3xl font-bold text-on-surface">
              {user ? `${user.name}'s Kitchen` : 'Guest Kitchen'}
            </h1>
            <p className="text-sm text-on-surface-variant">
              {user
                ? `Signed in as ${user.email}. Your saved recipes, meal planner, and preferences are synced.`
                : 'Sign in to sync your saved foods, drinks, baking recipes, and weekly meal planner.'}
            </p>
          </div>
        </div>

        {user ? (
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container self-start sm:self-center shrink-0"
          >
            <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">logout</span>
            <span>Sign out</span>
          </button>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90 self-start sm:self-center shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">login</span>
            <span>Sign in</span>
          </Link>
        )}
      </section>

      <section className="crave-fade-up bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-2xl font-bold text-on-surface">
            World Cuisines &amp; Dietary
          </h2>
          <p className="text-sm text-on-surface-variant">
            Used to tailor your Mood Planner and Pantry Match recommendations. Saved automatically.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {ALL_PREFS.map((label) => {
            const active = preferences.includes(label);
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => togglePreference(label)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
