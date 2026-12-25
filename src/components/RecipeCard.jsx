import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SPRING_GENTLE } from './MotionPrimitives';

export default function RecipeCard({ recipe, fromLabel = 'Recipes', fromPath = '/', badgeOverride }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={SPRING_GENTLE}
      className="h-full"
    >
      <Link
        to={`/recipe/${recipe.slug}`}
        state={{ fromLabel, fromPath }}
        className="crave-card group bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col h-full"
      >
        <div className="aspect-[4/3] w-full bg-surface-container-low relative overflow-hidden">
          <img
            src={recipe.img}
            alt={recipe.title}
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <span className="crave-photo-badge absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full font-mono text-xs text-primary tabular-nums">
            {badgeOverride || recipe.badge}
          </span>
        </div>
        <div className="p-4 flex flex-col gap-1.5 flex-1">
          <span className="text-xs font-medium text-secondary">{recipe.subtitle}</span>
          <h3 className="text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">
            {recipe.title}
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">{recipe.shortDesc}</p>
        </div>
      </Link>
    </motion.div>
  );
}
