import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INGREDIENT_SUGGESTIONS } from '../data/recipes';

const AppContext = createContext(null);

const THEME_KEY = 'crave-theme';
const USER_KEY = 'crave-user';
const SAVED_KEY = 'crave-saved-recipes';
const PREFS_KEY = 'crave-preferences';
const GROCERY_KEY = 'crave-grocery-items';
const PLANNER_KEY = 'crave-meal-plan';

const DEFAULT_MEAL_PLAN = [
  {
    day: 'Monday',
    tag: '2 slots',
    slots: [
      { label: 'Dinner · Food', slug: 'lahori-chicken-biryani' },
      { label: 'Afternoon · Drink', slug: 'chaunsa-mango-lassi' }
    ]
  },
  {
    day: 'Tuesday',
    tag: '2 slots',
    slots: [
      { label: 'Lunch · Food', slug: 'creamy-chicken-alfredo-pasta' },
      { label: 'Evening · Drink', slug: 'mint-margarita' }
    ]
  },
  {
    day: 'Wednesday',
    tag: '2 slots',
    slots: [
      { label: 'Dinner · Food', slug: 'chicken-chow-mein' },
      { label: 'Evening · Drink', slug: 'karak-doodh-patti-chai' }
    ]
  },
  {
    day: 'Weekend Bake',
    tag: 'Baking',
    slots: [
      { label: 'Saturday · Cake', slug: 'fudgy-chocolate-lava-cake' },
      { label: 'Sunday · Sweet', slug: 'classic-tres-leches-milk-cake' }
    ]
  }
];

function guessAisle(text) {
  const lower = (text || '').toLowerCase();
  const matched = INGREDIENT_SUGGESTIONS.find((i) => lower.includes(i.name.toLowerCase()));
  if (matched) {
    if (matched.cat === 'Produce') return 'Produce';
    if (matched.cat === 'Dairy' || matched.cat === 'Drinks') return 'Dairy & Drinks';
    return 'Pantry & Spices';
  }
  if (/milk|yogurt|cream|butter|cheese|tea|coffee|soda|juice|water|ice|boba|matcha|espresso/.test(lower)) {
    return 'Dairy & Drinks';
  }
  if (/onion|garlic|ginger|tomato|mint|basil|coriander|parsley|lemon|lime|mango|chili|pepper|cabbage|carrot|cucumber|avocado|berry|strawberr|scallion|pea/.test(lower)) {
    return 'Produce';
  }
  return 'Pantry & Spices';
}

const DEFAULT_GROCERIES = [
  { id: 'g1', aisle: 'Produce', text: '2 ripe Chaunsa mangoes', checked: false },
  { id: 'g2', aisle: 'Produce', text: 'Fresh mint & coriander bunch', checked: true },
  { id: 'g3', aisle: 'Produce', text: '5 ripe red tomatoes & fresh ginger', checked: false },
  { id: 'g4', aisle: 'Produce', text: '1 large lemon & fresh basil', checked: false },
  { id: 'g5', aisle: 'Pantry & Spices', text: 'Aged basmati rice (1 kg)', checked: true },
  { id: 'g6', aisle: 'Pantry & Spices', text: 'Garam masala & green cardamom pods', checked: false },
  { id: 'g7', aisle: 'Pantry & Spices', text: 'Soy sauce, rice vinegar & roasted peanuts', checked: false },
  { id: 'g8', aisle: 'Dairy & Drinks', text: 'Thick plain yogurt & whole milk', checked: false },
  { id: 'g9', aisle: 'Dairy & Drinks', text: 'Barista oat milk', checked: false },
  { id: 'g10', aisle: 'Dairy & Drinks', text: 'Dried hibiscus petals & yuzu juice', checked: false }
];

const DEFAULT_PREFS = ['Pakistani & Halal', 'Chinese & East Asian', 'Drinks & Mocktails'];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [user, setUser] = useState(() => readJson(USER_KEY, null));
  const [savedSlugs, setSavedSlugs] = useState(() =>
    readJson(SAVED_KEY, ['lahori-chicken-biryani', 'chaunsa-mango-lassi', 'creamy-chicken-alfredo-pasta'])
  );
  const [preferences, setPreferences] = useState(() => readJson(PREFS_KEY, DEFAULT_PREFS));
  const [groceries, setGroceries] = useState(() => readJson(GROCERY_KEY, DEFAULT_GROCERIES));
  const [mealPlan, setMealPlan] = useState(() => readJson(PLANNER_KEY, DEFAULT_MEAL_PLAN));
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const switchingRef = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {}
  }, [user]);

  useEffect(() => {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(savedSlugs)); } catch {}
  }, [savedSlugs]);

  useEffect(() => {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(preferences)); } catch {}
  }, [preferences]);

  useEffect(() => {
    try { localStorage.setItem(GROCERY_KEY, JSON.stringify(groceries)); } catch {}
  }, [groceries]);

  useEffect(() => {
    try { localStorage.setItem(PLANNER_KEY, JSON.stringify(mealPlan)); } catch {}
  }, [mealPlan]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  // GPU-composited top-down curtain theme toggle (zero lag)
  const toggleTheme = useCallback(() => {
    if (switchingRef.current) return;
    const reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && typeof document.startViewTransition === 'function') {
      switchingRef.current = true;
      document.documentElement.classList.add('crave-theme-switching');
      const vt = document.startViewTransition(() => {
        setIsDark((prev) => {
          const next = !prev;
          document.documentElement.classList.toggle('dark', next);
          return next;
        });
      });
      vt.finished.finally(() => {
        document.documentElement.classList.remove('crave-theme-switching');
        switchingRef.current = false;
      });
      return;
    }

    setIsDark((prev) => !prev);
  }, []);

  const signIn = useCallback((email) => {
    const rawName = email.split('@')[0].replace(/[._-]+/g, ' ');
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    setUser({ email, name });
    showToast(`Signed in as ${name}`);
  }, [showToast]);

  const signOut = useCallback(() => {
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const toggleSaveRecipe = useCallback((slug, title) => {
    setSavedSlugs((prev) => {
      const exists = prev.includes(slug);
      showToast(exists ? `Removed "${title}" from Saved` : `Saved "${title}" to your Recipe Box`);
      return exists ? prev.filter((s) => s !== slug) : [...prev, slug];
    });
  }, [showToast]);

  const togglePreference = useCallback((label) => {
    setPreferences((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );
    showToast('Preferences saved');
  }, [showToast]);

  const addGroceryItem = useCallback((text) => {
    const clean = text.trim();
    if (!clean) return;
    const aisle = guessAisle(clean);
    setGroceries((prev) => [
      ...prev,
      { id: 'g-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), aisle, text: clean, checked: false }
    ]);
    showToast(`Added "${clean}" to ${aisle}`);
  }, [showToast]);

  const addMultipleGroceryItems = useCallback((items) => {
    const cleaned = items.map((t) => t.trim()).filter(Boolean);
    if (!cleaned.length) return 0;
    let addedCount = 0;
    setGroceries((prev) => {
      const existing = new Set(prev.map((g) => g.text.toLowerCase()));
      const additions = [];
      cleaned.forEach((txt, idx) => {
        if (!existing.has(txt.toLowerCase())) {
          existing.add(txt.toLowerCase());
          additions.push({
            id: `g-${Date.now()}-${idx}`,
            aisle: guessAisle(txt),
            text: txt,
            checked: false
          });
        }
      });
      addedCount = additions.length;
      return additions.length ? [...prev, ...additions] : prev;
    });
    setTimeout(() => {
      showToast(
        addedCount > 0
          ? `Added ${addedCount} ingredient${addedCount === 1 ? '' : 's'} to Grocery List`
          : 'All selected ingredients are already on your Grocery List'
      );
    }, 0);
    return addedCount;
  }, [showToast]);

  const removeGroceryItem = useCallback((id) => {
    setGroceries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleGroceryItem = useCallback((id) => {
    setGroceries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  }, []);

  const resetGroceryChecks = useCallback(() => {
    setGroceries((prev) => prev.map((item) => ({ ...item, checked: false })));
    showToast('Cleared all grocery checkmarks');
  }, [showToast]);

  const updateMealSlot = useCallback((dayIndex, slotIndex, newSlug) => {
    setMealPlan((prev) =>
      prev.map((day, dIdx) =>
        dIdx !== dayIndex
          ? day
          : {
              ...day,
              slots: day.slots.map((slot, sIdx) =>
                sIdx !== slotIndex ? slot : { ...slot, slug: newSlug }
              )
            }
      )
    );
    showToast('Meal plan updated');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        isDark,
        toggleTheme,
        user,
        signIn,
        signOut,
        savedSlugs,
        toggleSaveRecipe,
        preferences,
        togglePreference,
        groceries,
        addGroceryItem,
        addMultipleGroceryItems,
        removeGroceryItem,
        toggleGroceryItem,
        resetGroceryChecks,
        mealPlan,
        updateMealSlot,
        toast,
        showToast
      }}
    >
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-60 px-5 py-2.5 rounded-full bg-on-surface text-surface dark:bg-surface dark:text-on-surface text-sm font-medium shadow-xl pointer-events-none"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
