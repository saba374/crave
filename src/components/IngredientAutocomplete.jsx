import React, { useState, useRef, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INGREDIENT_SUGGESTIONS } from '../data/recipes';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function IngredientAutocomplete({
  value,
  onChange,
  onSelect,
  placeholder,
  ariaLabel,
  inputId
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapRef = useRef(null);

  const matches = useMemo(() => {
    const q = (value || '').trim().toLowerCase();
    if (!q) return INGREDIENT_SUGGESTIONS.slice(0, 7);
    const starts = INGREDIENT_SUGGESTIONS.filter((i) => i.name.toLowerCase().startsWith(q));
    const contains = INGREDIENT_SUGGESTIONS.filter(
      (i) =>
        !i.name.toLowerCase().startsWith(q) &&
        (i.name.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q))
    );
    return [...starts, ...contains].slice(0, 8);
  }, [value]);

  useEffect(() => {
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const pick = (name) => {
    setOpen(false);
    setActiveIndex(-1);
    onSelect(name);
  };

  const handleKeyDown = (e) => {
    if (!open || matches.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      pick(matches[activeIndex].name);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const renderHighlighted = (text) => {
    const q = (value || '').trim();
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx < 0) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-primary font-bold">{text.slice(idx, idx + q.length)}</span>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div ref={wrapRef} className="relative flex-1 min-w-0">
      <input
        id={inputId}
        type="text"
        value={value}
        autoComplete="off"
        aria-label={ariaLabel}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
      />
      <AnimatePresence>
        {open && matches.length > 0 && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
            className="origin-top absolute top-full left-0 right-0 mt-1.5 z-50 max-h-64 overflow-y-auto rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl p-1.5"
          >
            {matches.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(item.name);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-sm text-on-surface cursor-pointer ${
                  idx === activeIndex ? 'bg-surface-container' : 'hover:bg-surface-container-low'
                }`}
              >
                <span>{renderHighlighted(item.name)}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant shrink-0">
                  {item.cat}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
