import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';

export function InstallAppPage() {
  const [platform, setPlatform] = useState<'ios' | 'android'>('ios');

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          to="/app/profile"
          aria-label="بازگشت به پروفایل"
          className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-primary hover:bg-light-surface-container-low"
        >
          <Icon name="arrow_forward" />
        </Link>
        <div>
          <h1 className="font-display text-title-lg text-light-primary">
            لرنینگو را مثل یک اپلیکیشن نصب کنید
          </h1>
          <p className="text-label-sm text-light-on-surface-variant">
            بدون نیاز به اپ‌استور، گوگل‌پلی یا فیلترشکن
          </p>
        </div>
      </div>

      {/* Platform Switcher */}
      <div
        role="tablist"
        aria-label="انتخاب سیستم‌عامل گوشی"
        className="grid grid-cols-2 p-1 rounded-full bg-light-surface-container"
      >
        <button
          type="button"
          role="tab"
          aria-selected={platform === 'ios'}
          onClick={() => setPlatform('ios')}
          className={`py-2 px-3 rounded-full text-label-sm font-semibold transition-colors duration-state ${
            platform === 'ios'
              ? 'bg-light-primary text-light-on-primary'
              : 'text-light-on-surface-variant'
          }`}
        >
          آیفون (iOS Safari)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={platform === 'android'}
          onClick={() => setPlatform('android')}
          className={`py-2 px-3 rounded-full text-label-sm font-semibold transition-colors duration-state ${
            platform === 'android'
              ? 'bg-light-primary text-light-on-primary'
              : 'text-light-on-surface-variant'
          }`}
        >
          اندروید (Chrome)
        </button>
      </div>

      {platform === 'ios' ? (
        <ol className="space-y-3">
          <li className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex gap-3.5">
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-bold flex items-center justify-center shrink-0">
              ۱
            </span>
            <div className="space-y-1">
              <h2 className="font-display text-title-md text-light-primary">
                صفحه را در مرورگر Safari باز کنید
              </h2>
              <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                مطمئن شوید وب‌سایت لرنینگو را با مرورگر Safari باز کرده‌اید (نه مرورگر داخلی تلگرام
                یا اینستاگرام).
              </p>
            </div>
          </li>

          <li className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex gap-3.5">
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-bold flex items-center justify-center shrink-0">
              ۲
            </span>
            <div className="space-y-2">
              <h2 className="font-display text-title-md text-light-primary">دکمه Share را بزنید</h2>
              <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                در نوار پایین سافاری، روی آیکون اشتراک‌گذاری (مربع با فلش رو به بالا) ضربه بزنید.
              </p>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-primary text-label-sm font-semibold"
              >
                <Icon name="ios_share" className="text-[17px] text-brand-teal" />
                <span>Share</span>
              </span>
            </div>
          </li>

          <li className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex gap-3.5">
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-bold flex items-center justify-center shrink-0">
              ۳
            </span>
            <div className="space-y-2">
              <h2 className="font-display text-title-md text-light-primary">
                گزینه Add to Home Screen را انتخاب کنید
              </h2>
              <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                منو را به پایین بکشید، روی Add to Home Screen بزنید و در بالا دکمه Add را تایید
                کنید.
              </p>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-primary text-label-sm font-semibold"
              >
                <Icon name="add_box" className="text-[17px] text-brand-teal" />
                <span>Add to Home Screen</span>
              </span>
            </div>
          </li>
        </ol>
      ) : (
        <ol className="space-y-3">
          <li className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex gap-3.5">
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-bold flex items-center justify-center shrink-0">
              ۱
            </span>
            <div className="space-y-1">
              <h2 className="font-display text-title-md text-light-primary">
                منوی مرورگر Chrome را باز کنید
              </h2>
              <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                در نوار بالای مرورگر Google Chrome روی آیکون سه‌نقطه ضربه بزنید.
              </p>
            </div>
          </li>

          <li className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex gap-3.5">
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container font-bold flex items-center justify-center shrink-0">
              ۲
            </span>
            <div className="space-y-2">
              <h2 className="font-display text-title-md text-light-primary">
                گزینه Install app را بزنید
              </h2>
              <p className="text-body-md text-light-on-surface-variant leading-relaxed">
                گزینه Install app یا Add to Home screen را انتخاب و نصب را تایید کنید.
              </p>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-primary text-label-sm font-semibold"
              >
                <Icon name="add_to_home_screen" className="text-[17px] text-brand-teal" />
                <span>Install app</span>
              </span>
            </div>
          </li>
        </ol>
      )}

      <Link
        to="/app"
        className="w-full inline-flex items-center justify-center py-3 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg transition-colors duration-state"
      >
        متوجه شدم، بازگشت به کتابخانه
      </Link>
    </div>
  );
}
