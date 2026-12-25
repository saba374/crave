import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { signIn, signOut, showToast } = useApp();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    if (password.trim().length < 4) {
      showToast('Please enter a password (at least 4 characters)');
      return;
    }
    signIn(cleanEmail);
    navigate('/saved');
  };

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="crave-fade-up w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <span className="w-12 h-12 rounded-full bg-primary text-on-primary inline-flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 4.5c0-1 .8-1.5.8-2.5M13.5 4.5c0-1 .8-1.5.8-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4 11.5h13a1 1 0 0 1 1 1v1.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-1.5a1 1 0 0 1 1-1Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M18 12.5h2.5a1 1 0 0 1 0 2H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M8 8.5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <h1 className="font-headline text-3xl font-bold text-on-surface">
            {isSignUp ? 'Create your Crave account' : 'Welcome to Crave'}
          </h1>
          <p className="text-sm text-on-surface-variant">
            Sign in to save your favorite recipes and unlock your weekly meal planner.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="login-email" className="text-sm font-semibold text-on-surface">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maya@kitchenmail.com"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface placeholder:text-on-surface-variant"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-semibold text-on-surface">
                Password
              </label>
              <button
                type="button"
                onClick={() =>
                  showToast(
                    email.trim()
                      ? `Password reset link sent to ${email.trim()}`
                      : 'Enter your email above first, then click Forgot password'
                  )
                }
                className="text-xs font-semibold text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface placeholder:text-on-surface-variant"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90"
          >
            {isSignUp ? 'Create account' : 'Sign in to Crave'}
          </button>

          <button
            type="button"
            onClick={() => setIsSignUp((s) => !s)}
            className="text-xs font-semibold text-primary hover:underline self-center"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
          </button>
        </form>

        <div className="flex flex-col items-center text-center gap-1 pt-4 border-t border-outline-variant">
          <Link
            to="/"
            onClick={() => signOut()}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Continue as guest
          </Link>
          <p className="text-xs text-on-surface-variant">
            Guests can browse and use timers. Saving and Meal Planner require an account.
          </p>
        </div>
      </div>
    </main>
  );
}
