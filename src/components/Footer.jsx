import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-sm text-on-surface-variant">
          Crave — Recipe discovery, pantry matching, and weekly meal planning for foods, drinks &amp; baking.
        </p>
        <div className="flex items-center gap-6">
          <Link to="/grocery" className="text-sm font-semibold text-on-surface-variant hover:text-primary">
            Grocery List
          </Link>
          <Link to="/profile" className="text-sm font-semibold text-on-surface-variant hover:text-primary">
            Profile
          </Link>
          <Link to="/help" className="text-sm font-semibold text-on-surface-variant hover:text-primary">
            Help
          </Link>
        </div>
      </div>
    </footer>
  );
}
