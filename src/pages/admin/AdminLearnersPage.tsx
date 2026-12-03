import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { Icon } from '../../components/Icon';
import type { Learner } from '../../types/domain';

const PLAN_FA: Record<Learner['plan'], string> = {
  'Annual Pass': 'اشتراک سالانه',
  Monthly: 'اشتراک ماهانه',
  '7-Day Trial': 'دوره آزمایشی ۷ روزه',
  Free: 'رایگان',
};

export function AdminLearnersPage() {
  const [learners, setLearners] = useState<Learner[]>([]);
  const [planFilter, setPlanFilter] = useState<'ALL' | 'Annual Pass' | 'Monthly' | '7-Day Trial'>(
    'ALL'
  );
  const [query, setQuery] = useState('');

  const load = () => {
    api.getLearners().then(setLearners);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (learner: Learner) => {
    const nextStatus = learner.status === 'active' ? 'inactive' : 'active';
    await api.updateLearner(learner.id, { status: nextStatus });
    load();
  };

  const filtered = learners.filter((l) => {
    const matchesPlan = planFilter === 'ALL' || l.plan === planFilter;
    const matchesQuery =
      !query.trim() ||
      l.name.toLowerCase().includes(query.toLowerCase()) ||
      l.phone.includes(query) ||
      l.email.toLowerCase().includes(query.toLowerCase());
    return matchesPlan && matchesQuery;
  });

  const handleExportCsv = () => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Plan', 'Status', 'Level', 'StreakDays', 'MinutesThisWeek'];
    const rows = filtered.map((l) => [
      l.id,
      `"${l.name}"`,
      `"${l.phone}"`,
      l.email,
      `"${l.plan}"`,
      l.status,
      l.level,
      l.streakDays,
      l.minutesThisWeek,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'learningo-learners.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-md text-light-primary">فهرست زبان‌آموزان</h1>
          <p className="text-body-md text-light-on-surface-variant mt-1">
            مشاهده زبان‌آموزان ثبت‌نام‌شده، وضعیت اشتراک، فعالیت هفتگی و کنترل دسترسی حساب.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-label-lg text-light-primary shrink-0"
        >
          <Icon name="download" className="text-[19px] text-brand-teal" />
          <span>خروجی اکسل (CSV)</span>
        </button>
      </div>

      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-light-outline-variant/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['ALL', `همه (${learners.length})`],
                ['Annual Pass', 'اشتراک سالانه'],
                ['Monthly', 'اشتراک ماهانه'],
                ['7-Day Trial', 'دوره آزمایشی ۷ روزه'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPlanFilter(key)}
                className={`px-3.5 py-1.5 rounded-full text-label-sm font-semibold transition-colors duration-state ${
                  planFilter === key
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <search className="w-full md:w-64">
            <label htmlFor="learners-search" className="sr-only">
              جستجوی زبان‌آموز
            </label>
            <input
              id="learners-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی نام، موبایل یا ایمیل…"
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-1.5 text-body-md focus:bg-white focus:border-brand-teal focus:ring-0"
            />
          </search>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="جدول زبان‌آموزان"
          className="learningo-table-wrapper"
        >
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant/60 text-label-sm text-light-on-surface-variant">
                <th className="py-3 px-4 font-semibold">زبان‌آموز</th>
                <th className="py-3 px-4 font-semibold">پلن اشتراک</th>
                <th className="py-3 px-4 font-semibold">سطح و استمرار</th>
                <th className="py-3 px-4 font-semibold">مطالعه هفتگی</th>
                <th className="py-3 px-4 font-semibold">وضعیت</th>
                <th className="py-3 px-4 font-semibold text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-surface-container text-body-md">
              {filtered.map((learner) => (
                <tr key={learner.id} className="hover:bg-light-surface-container-low/50">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-light-primary">{learner.name}</p>
                    <p dir="ltr" className="text-right font-mono text-label-sm text-light-on-surface-variant">
                      {learner.phone}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="text-label-sm font-semibold px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-primary">
                      {PLAN_FA[learner.plan]}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-label-sm">
                    <span dir="ltr" className="font-mono text-light-secondary font-semibold">
                      {learner.level}
                    </span>{' '}
                    • {learner.streakDays} روز متوالی
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-label-sm text-light-on-surface-variant">
                    {learner.minutesThisWeek} دقیقه • {learner.booksCompleted} کتاب
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${
                        learner.status === 'active'
                          ? 'bg-light-secondary-container/70 text-light-on-secondary-container'
                          : 'bg-light-error-container text-light-on-error-container'
                      }`}
                    >
                      {learner.status === 'active' ? 'فعال' : 'غیرفعال'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-left">
                    <button
                      type="button"
                      onClick={() => toggleStatus(learner)}
                      className="px-3 py-1 rounded-full border border-light-outline-variant hover:border-brand-teal text-label-sm font-semibold text-light-primary"
                    >
                      {learner.status === 'active' ? 'غیرفعال‌سازی' : 'فعال‌سازی'}
                    </button>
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
