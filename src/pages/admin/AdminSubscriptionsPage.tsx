import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { SubscriptionPlan, Transaction } from '../../types/domain';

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
          Subscriptions &amp; Transactions
        </h1>
        <p className="text-body-md text-light-on-surface-variant mt-1">
          Configure Iranian Toman subscription plans and inspect verified Shetab / ZarinPal payments.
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
              <h2 className="font-display text-title-lg text-light-primary">{plan.name}</h2>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                {plan.durationDays}d
              </span>
            </div>

            <div>
              <label
                htmlFor={`plan-price-${plan.id}`}
                className="block text-label-sm text-light-on-surface-variant mb-1"
              >
                Price (Iranian Toman)
              </label>
              <input
                id={`plan-price-${plan.id}`}
                type="number"
                step={5000}
                value={plan.priceToman}
                onChange={(e) => {
                  const next = [...plans];
                  next[idx] = { ...plan, priceToman: Number(e.target.value) };
                  setPlans(next);
                }}
                className="w-full rounded-md border border-light-outline-variant px-3 py-2 font-mono text-body-md"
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
              <span>Visible on landing &amp; checkout</span>
            </label>

            <button
              type="button"
              onClick={() => handleSavePlan(plan)}
              className="w-full py-2 rounded-full bg-light-primary hover:bg-brand-navy text-light-on-primary text-label-lg"
            >
              {savedId === plan.id ? 'Updated!' : 'Update plan'}
            </button>
          </div>
        ))}
      </section>

      {/* Recent Transactions */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-light-outline-variant/60">
          <h2 className="font-display text-title-lg text-light-primary">Recent Transactions</h2>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Recent payment transactions"
          className="learningo-table-wrapper"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant/60 text-label-sm text-light-on-surface-variant">
                <th className="py-3 px-4 font-semibold">Ref ID</th>
                <th className="py-3 px-4 font-semibold">Learner</th>
                <th className="py-3 px-4 font-semibold">Plan</th>
                <th className="py-3 px-4 font-semibold">Amount</th>
                <th className="py-3 px-4 font-semibold">Gateway</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-surface-container text-body-md">
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="py-3 px-4 font-mono text-label-sm text-light-primary">
                    {tx.refId}
                  </td>
                  <td className="py-3 px-4 font-semibold text-light-on-surface">
                    {tx.learnerName}
                  </td>
                  <td className="py-3 px-4 text-light-on-surface-variant">{tx.planName}</td>
                  <td className="py-3 px-4 font-mono font-semibold text-light-primary">
                    {tx.amountToman.toLocaleString('en-US')} T
                  </td>
                  <td className="py-3 px-4 text-light-on-surface-variant">{tx.gateway}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-label-sm font-semibold capitalize ${
                        tx.status === 'verified'
                          ? 'bg-light-secondary-container/70 text-light-on-secondary-container'
                          : 'bg-light-error-container text-light-on-error-container'
                      }`}
                    >
                      {tx.status}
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
