import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { useAuth } from '../context/AuthContext';

export function SignInPage() {
  const navigate = useNavigate();
  const { signInWithPhone, signInWithGoogle, signInDemoAdmin } = useAuth();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('+98 912 345 6789');
  const [otp, setOtp] = useState(['1', '2', '3', '4', '5', '6']);
  const [error, setError] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid Iranian mobile number (e.g. +98 912 345 6789).');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    setOtp((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (clean && index < 5) {
      const nextEl = document.getElementById(`otp-input-${index + 1}`);
      nextEl?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Enter the 6-digit SMS verification code (demo code: 123456).');
      return;
    }
    setError('');
    signInWithPhone(phone);
    navigate('/app');
  };

  const handleGoogle = () => {
    signInWithGoogle();
    navigate('/app');
  };

  const handleDemoAdmin = () => {
    signInDemoAdmin();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-light-background flex flex-col justify-between p-4 sm:p-6">
      <header className="max-w-md w-full mx-auto pt-2 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-label-lg text-light-on-surface-variant hover:text-light-primary"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          <span>Back to home</span>
        </Link>
        <Link to="/admin" className="text-label-sm text-light-secondary font-semibold hover:underline">
          Admin CMS
        </Link>
      </header>

      <main className="max-w-md w-full mx-auto my-8">
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 space-y-6">
          <div className="space-y-3 text-center">
            <div className="flex justify-center">
              <Logo className="h-8" />
            </div>
            <h1 className="font-display text-headline-md text-light-primary">
              Sign in to Learningo
            </h1>
            <p className="text-body-md text-light-on-surface-variant">
              Continue your daily English reading, audiobooks, and saved Persian flashcards.
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="phone-input"
                  className="block text-label-lg text-light-on-surface mb-1.5"
                >
                  Mobile number (Iran)
                </label>
                <div className="relative">
                  <input
                    id="phone-input"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+98 912 345 6789"
                    aria-invalid={Boolean(error)}
                    aria-describedby="phone-help"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-mono text-body-lg text-light-on-surface focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                  />
                </div>
                <p id="phone-help" className="mt-1.5 text-label-sm text-light-on-surface-variant">
                  We’ll send a 6-digit SMS code via Kavenegar.
                </p>
              </div>

              {error && (
                <p role="alert" className="text-body-md text-light-error bg-light-error-container/50 rounded px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
              >
                <Icon name="sms" className="text-[19px]" />
                <span>Send SMS code</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4" noValidate>
              <div className="flex items-center justify-between text-body-md">
                <span className="text-light-on-surface-variant">
                  Code sent to <strong className="font-mono text-light-primary">{phone}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-label-sm text-light-secondary font-semibold hover:underline"
                >
                  Change number
                </button>
              </div>

              <fieldset>
                <legend className="text-label-lg text-light-on-surface mb-2">
                  Enter 6-digit verification code
                </legend>
                <div className="grid grid-cols-6 gap-2" dir="ltr">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-input-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      aria-label={`Digit ${idx + 1}`}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      className="w-full h-12 text-center font-mono text-title-lg rounded-md border border-light-outline-variant bg-light-surface-container-low focus:bg-white focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                    />
                  ))}
                </div>
                <p className="mt-2 text-label-sm text-light-on-surface-variant">
                  MVP Demo tip: pre-filled with <span className="font-mono font-semibold">123456</span>.
                </p>
              </fieldset>

              {error && (
                <p role="alert" className="text-body-md text-light-error bg-light-error-container/50 rounded px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
              >
                <Icon name="verified_user" className="text-[19px]" />
                <span>Verify &amp; sign in</span>
              </button>
            </form>
          )}

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-light-outline-variant" />
            <span className="mx-3 text-label-sm text-light-outline">or</span>
            <div className="flex-grow border-t border-light-outline-variant" />
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-on-surface transition-colors duration-state"
          >
            <Icon name="account_circle" className="text-[20px] text-brand-navy" />
            <span>Continue with Google</span>
          </button>

          {/* Product Demo Quick Access */}
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-3.5 space-y-2">
            <p className="text-label-sm font-semibold text-light-on-surface-variant">
              Product Demo Quick Access
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleGoogle}
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-sm font-semibold text-light-primary hover:border-brand-teal"
              >
                Learner App →
              </button>
              <button
                type="button"
                onClick={handleDemoAdmin}
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-sm font-semibold text-light-secondary hover:border-brand-teal"
              >
                Admin Panel →
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-label-sm text-light-outline pb-2">
        By signing in you agree to Learningo’s Terms &amp; Privacy Policy.
      </footer>
    </div>
  );
}
