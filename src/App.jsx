import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { PageMotion } from './components/MotionPrimitives';
import RecipeSearchPage from './pages/RecipeSearchPage';
import RecipeGuidePage from './pages/RecipeGuidePage';
import PantryMatchPage from './pages/PantryMatchPage';
import MoodRecommenderPage from './pages/MoodRecommenderPage';
import QuickRecipesPage from './pages/QuickRecipesPage';
import SavedRecipesPage from './pages/SavedRecipesPage';
import MealPlannerPage from './pages/MealPlannerPage';
import GroceryListPage from './pages/GroceryListPage';
import ProfilePage from './pages/ProfilePage';
import HelpPage from './pages/HelpPage';
import LoginPage from './pages/LoginPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <PageMotion key={location.pathname} className="flex-1 flex flex-col">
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
      </PageMotion>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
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
