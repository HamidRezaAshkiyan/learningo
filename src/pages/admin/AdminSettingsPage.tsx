import React, { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { PlatformSettings } from '../../types/domain';

export function AdminSettingsPage() {
  const [settings, setSettings] = useState<PlatformSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    api.getSettings().then(setSettings);
  }, []);

  if (!settings) {
    return <p className="text-body-md text-light-on-surface-variant">در حال بارگذاری تنظیمات…</p>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const updated = await api.updateSettings(settings);
    setSettings(updated);
    setSaving(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-md text-light-primary">تنظیمات پلتفرم</h1>
          <p className="text-body-md text-light-on-surface-variant mt-1">
            پیکربندی درگاه پرداخت شتاب، احراز هویت پیامکی و حالت تعمیر و نگهداری.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedToast && (
            <span className="text-label-sm font-semibold text-light-secondary bg-light-secondary-container/60 px-3 py-1.5 rounded-full">
              تنظیمات ذخیره شد!
            </span>
          )}
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg"
          >
            {saving ? 'در حال ذخیره…' : 'ذخیره تنظیمات'}
          </button>
        </div>
      </div>

      {/* Subscription & Shetab Payment */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
        <h2 className="font-display text-title-lg text-light-primary">اشتراک و پرداخت شتاب</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-gateway" className="block text-label-lg mb-1">
              درگاه پرداخت ایرانی
            </label>
            <select
              id="set-gateway"
              value={settings.paymentGateway}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  paymentGateway: e.target.value as PlatformSettings['paymentGateway'],
                })
              }
              className="w-full rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
            >
              <option value="ZarinPal">زرین‌پال (ZarinPal v4)</option>
              <option value="IDPay">آیدی‌پی (IDPay)</option>
              <option value="Zibal">زیبال (Zibal)</option>
            </select>
          </div>
          <div>
            <label htmlFor="set-trial" className="block text-label-lg mb-1">
              مدت دوره تست رایگان (روز)
            </label>
            <input
              id="set-trial"
              dir="ltr"
              type="number"
              min={0}
              max={30}
              value={settings.freeTrialDays}
              onChange={(e) =>
                setSettings({ ...settings, freeTrialDays: Number(e.target.value) })
              }
              className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-merchant" className="block text-label-lg mb-1">
              کد پذیرنده (Merchant ID)
            </label>
            <input
              id="set-merchant"
              dir="ltr"
              value={settings.merchantId}
              onChange={(e) => setSettings({ ...settings, merchantId: e.target.value })}
              className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
            />
          </div>
          <div>
            <label htmlFor="set-callback" className="block text-label-lg mb-1">
              آدرس بازگشت (Callback URL)
            </label>
            <input
              id="set-callback"
              dir="ltr"
              value={settings.callbackUrl}
              onChange={(e) => setSettings({ ...settings, callbackUrl: e.target.value })}
              className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
            />
          </div>
        </div>
      </section>

      {/* Authentication */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4">
        <h2 className="font-display text-title-lg text-light-primary">
          احراز هویت (پیامک و گوگل)
        </h2>

        <div>
          <label htmlFor="set-sms" className="block text-label-lg mb-1">
            سرویس‌دهنده پیامک (OTP)
          </label>
          <select
            id="set-sms"
            value={settings.smsProvider}
            onChange={(e) =>
              setSettings({
                ...settings,
                smsProvider: e.target.value as PlatformSettings['smsProvider'],
              })
            }
            className="w-full sm:w-72 rounded-md border border-light-outline-variant px-3 py-2 text-body-md"
          >
            <option value="Kavenegar">کاوه‌نگار (Kavenegar)</option>
            <option value="SMS.ir">اس‌ام‌اس دات آی‌آر (SMS.ir)</option>
            <option value="Melipayamak">ملی‌پیامک (Melipayamak)</option>
          </select>
        </div>

        <div className="space-y-2.5 pt-1">
          <label className="flex items-center gap-2.5 text-body-md cursor-pointer">
            <input
              type="checkbox"
              checked={settings.smsOtpEnabled}
              onChange={(e) => setSettings({ ...settings, smsOtpEnabled: e.target.checked })}
              className="rounded border-light-outline-variant text-brand-teal focus:ring-brand-teal"
            />
            <span>فعال‌سازی ورود با کد پیامکی موبایل</span>
          </label>
          <label className="flex items-center gap-2.5 text-body-md cursor-pointer">
            <input
              type="checkbox"
              checked={settings.googleOAuthEnabled}
              onChange={(e) => setSettings({ ...settings, googleOAuthEnabled: e.target.checked })}
              className="rounded border-light-outline-variant text-brand-teal focus:ring-brand-teal"
            />
            <span>فعال‌سازی ورود با حساب گوگل</span>
          </label>
        </div>
      </section>

      {/* Maintenance Mode */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-title-lg text-light-primary">حالت تعمیر و نگهداری</h2>
          <p className="text-body-md text-light-on-surface-variant mt-0.5">
            محدودسازی موقت دسترسی زبان‌آموزان هنگام به‌روزرسانی پایگاه‌داده یا فایل‌های صوتی.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })
          }
          className={`px-4 py-2 rounded-full text-label-lg shrink-0 transition-colors duration-state ${
            settings.maintenanceMode
              ? 'bg-light-error text-light-on-error'
              : 'border border-light-error text-light-error hover:bg-light-error-container/40'
          }`}
        >
          {settings.maintenanceMode ? 'حالت تعمیر فعال است' : 'فعال‌سازی حالت تعمیر'}
        </button>
      </section>
    </form>
  );
}
