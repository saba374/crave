import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { PageMotion } from './components/MotionPrimitives';
import RecipeSearchPage from './pages/RecipeSearchPage';

// Lazy-load secondary pages so the home page downloads fast on slow internet
const RecipeGuidePage = lazy(() => import('./pages/RecipeGuidePage'));
const PantryMatchPage = lazy(() => import('./pages/PantryMatchPage'));
const MoodRecommenderPage = lazy(() => import('./pages/MoodRecommenderPage'));
const QuickRecipesPage = lazy(() => import('./pages/QuickRecipesPage'));
const SavedRecipesPage = lazy(() => import('./pages/SavedRecipesPage'));
const MealPlannerPage = lazy(() => import('./pages/MealPlannerPage'));
const GroceryListPage = lazy(() => import('./pages/GroceryListPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

function PageFallback() {
  return (
    <div className="flex-1 flex items-center justify-center py-20 text-sm text-on-surface-variant">
      Loading...
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <PageMotion key={location.pathname} className="flex-1 flex flex-col">
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<RecipeSearchPage />} />
            <Route path="/recipe/:slug" element={<RecipeGuidePage />} />
            <Route path="/pantry" element={<PantryMatchPage />} />
            <Route path="/moods" element={<MoodRecommenderPage />} />
            <Route path="/quick" element={<QuickRecipesPage />} />
            <Route path="/saved" element={<SavedRecipesPage />} />
            <Route path="/planner" element={<MealPlannerPage />} />
            <Route path="/grocery" element={<GroceryListPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageMotion>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <div className="min-h-screen flex flex-col bg-surface text-on-surface">
            <Navbar />
            <AnimatedRoutes />
            <Footer />
          </div>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
