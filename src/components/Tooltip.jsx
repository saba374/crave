import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function Tooltip({ label, children, position = 'bottom', className = '' }) {
  const [visible, setVisible] = useState(false);

  const posClasses =
    position === 'top'
      ? 'bottom-full mb-2 left-1/2 -translate-x-1/2'
      : 'top-full mt-2 left-1/2 -translate-x-1/2';

  const arrowClasses =
    position === 'top'
      ? 'top-full left-1/2 -translate-x-1/2 border-4 crave-tooltip-arrow-top'
      : 'bottom-full left-1/2 -translate-x-1/2 border-4 crave-tooltip-arrow-bottom';

  return (
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      onClick={() => setVisible(false)}
    >
      {children}
      <AnimatePresence>
        {visible && label && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: position === 'top' ? 4 : -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === 'top' ? 3 : -3, scale: 0.95 }}
            transition={{ duration: 0.14, ease: EASE_EDITORIAL }}
            className={`crave-tooltip pointer-events-none absolute z-50 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-medium shadow-lg ${posClasses}`}
          >
            {label}
            <span aria-hidden="true" className={`absolute w-0 h-0 ${arrowClasses}`} />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
