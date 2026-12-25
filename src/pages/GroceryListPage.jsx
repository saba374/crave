import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import IngredientAutocomplete from '../components/IngredientAutocomplete';
import Tooltip from '../components/Tooltip';

const AISLES = ['Produce', 'Pantry & Spices', 'Dairy & Drinks'];

export default function GroceryListPage() {
  const { groceries, addGroceryItem, removeGroceryItem, toggleGroceryItem, resetGroceryChecks } = useApp();
  const [inputVal, setInputVal] = useState('');

  const checkedCount = useMemo(
    () => groceries.filter((g) => g.checked).length,
    [groceries]
  );

  const handleAdd = (raw) => {
    const val = (raw ?? inputVal).trim();
    if (!val) return;
    addGroceryItem(val);
    setInputVal('');
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Grocery List
          </h1>
          <p className="text-sm text-on-surface-variant">
            Check off items as you shop — new ingredients are automatically sorted into the right aisle.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <span className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface tabular-nums">
            {checkedCount} / {groceries.length} checked
          </span>
          <button
            type="button"
            onClick={resetGroceryChecks}
            className="px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-xs font-semibold text-primary hover:bg-surface-container cursor-pointer"
          >
            Reset checks
          </button>
        </div>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
        className="relative z-20 bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
      >
        <IngredientAutocomplete
          inputId="new-grocery-input"
          value={inputVal}
          onChange={setInputVal}
          onSelect={(name) => handleAdd(name)}
          ariaLabel="Add grocery ingredient"
          placeholder="Add an ingredient (e.g., saffron, oat milk, basmati rice, vanilla bean)..."
        />
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90 shrink-0 cursor-pointer"
        >
          Add item
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {AISLES.map((aisle) => {
          const items = groceries.filter((g) => g.aisle === aisle);
          return (
            <section
              key={aisle}
              className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                <h2 className="text-base font-semibold text-on-surface">{aisle}</h2>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  {items.length}
                </span>
              </div>
              {items.length === 0 ? (
                <p className="text-xs text-on-surface-variant py-2">No items in this aisle yet.</p>
              ) : (
                <ul className="flex flex-col gap-2">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.16 }}
                        className="group flex items-start justify-between gap-2 py-0.5"
                      >
                        <label className="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleGroceryItem(item.id)}
                            className="rounded text-primary mt-0.5 shrink-0"
                          />
                          <span
                            className={`text-sm leading-snug ${
                              item.checked ? 'line-through text-on-surface-variant' : 'text-on-surface'
                            }`}
                          >
                            {item.text}
                          </span>
                        </label>
                        <Tooltip label="Remove item">
                          <button
                            type="button"
                            onClick={() => removeGroceryItem(item.id)}
                            aria-label={`Remove ${item.text}`}
                            className="opacity-60 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 w-6 h-6 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-low cursor-pointer shrink-0 transition-opacity"
                          >
                            <span className="material-symbols-outlined text-sm" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </Tooltip>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
