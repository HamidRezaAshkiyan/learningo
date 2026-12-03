import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { SubscriptionPlan, Transaction } from '../../types/domain';

const PLAN_TITLES_FA: Record<string, string> = {
  monthly: 'اشتراک ماهانه',
  quarterly: 'اشتراک سه‌ماهه',
  annual: 'اشتراک سالانه',
};

export function AdminSubscriptionsPage() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savedId, setSavedId] = useState<string | null>(null);

  const load = () => {
    api.getSubscriptions().then((res) => {
      setPlans(res.plans);
      setTransactions(res.transactions);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const handleSavePlan = async (plan: SubscriptionPlan) => {
    await api.updatePlan(plan.id, { priceToman: plan.priceToman, active: plan.active });
    setSavedId(plan.id);
    setTimeout(() => setSavedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-headline-md text-light-primary">
          اشتراک‌ها و تراکنش‌های پرداخت
        </h1>
        <p className="text-body-md text-light-on-surface-variant mt-1">
          تنظیم تعرفه‌های تومانی و بررسی تراکنش‌های تاییدشده درگاه شتاب / زرین‌پال.
        </p>
      </div>

      {/* Plans Grid */}
      <section className="grid md:grid-cols-3 gap-4">
        {plans.map((plan, idx) => (
          <div
            key={plan.id}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-title-lg text-light-primary">
                {PLAN_TITLES_FA[plan.billingCycle] || plan.name}
              </h2>
              <span className="text-label-sm text-light-on-surface-variant">
                {plan.durationDays} روزه
              </span>
            </div>

            <div>
              <label
                htmlFor={`plan-price-${plan.id}`}
                className="block text-label-sm text-light-on-surface-variant mb-1"
              >
                مبلغ کل دوره (تومان)
              </label>
              <input
                id={`plan-price-${plan.id}`}
                dir="ltr"
                type="number"
                step={5000}
                value={plan.priceToman}
                onChange={(e) => {
                  const next = [...plans];
                  next[idx] = { ...plan, priceToman: Number(e.target.value) };
                  setPlans(next);
                }}
                className="w-full text-left rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
              />
            </div>

            <label className="flex items-center gap-2 text-body-md cursor-pointer">
              <input
                type="checkbox"
                checked={plan.active}
                onChange={(e) => {
                  const next = [...plans];
                  next[idx] = { ...plan, active: e.target.checked };
                  setPlans(next);
                }}
                className="rounded border-light-outline-variant text-brand-teal focus:ring-brand-teal"
              />
              <span>نمایش در صفحه اصلی و پرداخت</span>
            </label>

            <button
              type="button"
              onClick={() => handleSavePlan(plan)}
              className="w-full py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg"
            >
              {savedId === plan.id ? 'ذخیره شد!' : 'به‌روزرسانی پلن'}
            </button>
          </div>
        ))}
      </section>

      {/* Recent Transactions */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-light-outline-variant/60">
          <h2 className="font-display text-title-lg text-light-primary">تراکنش‌های اخیر</h2>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="تراکنش‌های اخیر پرداخت"
          className="learningo-table-wrapper"
        >
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant/60 text-label-sm text-light-on-surface-variant">
                <th className="py-3 px-4 font-semibold">کد رهگیری</th>
                <th className="py-3 px-4 font-semibold">زبان‌آموز</th>
                <th className="py-3 px-4 font-semibold">پلن</th>
                <th className="py-3 px-4 font-semibold">مبلغ (هزار تومان)</th>
                <th className="py-3 px-4 font-semibold">درگاه</th>
                <th className="py-3 px-4 font-semibold">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-surface-container text-body-md">
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td dir="ltr" className="text-right py-3 px-4 font-mono text-label-sm text-light-primary">
                    {tx.refId}
                  </td>
                  <td className="py-3 px-4 font-semibold text-light-on-surface">
                    {tx.learnerName}
                  </td>
                  <td className="py-3 px-4 text-light-on-surface-variant">{tx.planName}</td>
                  <td className="py-3 px-4 font-semibold text-light-primary">
                    {Math.round(tx.amountToman / 1000).toLocaleString('fa-IR')} هزار تومان
                  </td>
                  <td className="py-3 px-4 text-light-on-surface-variant">{tx.gateway}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${
                        tx.status === 'verified'
                          ? 'bg-light-secondary-container/70 text-light-on-secondary-container'
                          : 'bg-light-error-container text-light-on-error-container'
                      }`}
                    >
                      {tx.status === 'verified' ? 'تاییدشده' : 'ناموفق'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
