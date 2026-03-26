import React, { useState } from 'react';

const SignIn = ({ onBack, onSignIn }) => {
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    rememberMe: true,
  });

  const handleChange = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSignIn(formData);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_16px_40px_rgba(220,32,22,0.18)] sm:p-8">
        <div className="mb-6 space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            {isLoginMode ? 'Log In' : 'Sign In'}
          </p>
          <h2 className="text-3xl font-bold">
            {isLoginMode ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="text-sm leading-7 text-slate-300">
            {isLoginMode
              ? 'Use your existing account details to continue to Tasty Town.'
              : 'Enter your details to create a quick account for Tasty Town.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <input
              type="text"
              value={formData.fullName}
              onChange={(event) => handleChange('fullName', event.target.value)}
              placeholder="Full name"
              required={!isLoginMode}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
            />
          )}
          <input
            type="email"
            value={formData.email}
            onChange={(event) => handleChange('email', event.target.value)}
            placeholder="Email address"
            required
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
          />
          <input
            type="password"
            value={formData.password}
            onChange={(event) => handleChange('password', event.target.value)}
            placeholder="Password"
            required
            minLength={6}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
          />

          <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={(event) => handleChange('rememberMe', event.target.checked)}
                className="accent-orange-500"
              />
              Remember me
            </label>
            <a href="#" className="text-orange-400 hover:text-orange-300">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-orange-400"
          >
            {isLoginMode ? 'Log In' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-slate-300">
          {isLoginMode ? 'Need a new account?' : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => setIsLoginMode((current) => !current)}
            className="font-semibold text-orange-400 transition-colors duration-200 hover:text-orange-300"
          >
            {isLoginMode ? 'Sign in here' : 'Log in here'}
          </button>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="mt-4 w-full rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:border-orange-500 hover:text-orange-400"
        >
          Back to Home
        </button>
      </div>
    </section>
  );
};

export default SignIn;
