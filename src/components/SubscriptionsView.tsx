import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  BillingCadence,
  SubscriptionPlan,
  SubscriptionTierId
} from '../types/education';
import { SUBSCRIPTION_PLANS } from '../data/courses';

interface SubscriptionsViewProps {
  activePlanId: SubscriptionTierId;
  activeCadence: BillingCadence;
  onSelectPlan: (plan: SubscriptionPlan, cadence: BillingCadence) => void;
}

export const SubscriptionsView: React.FC<SubscriptionsViewProps> = ({
  activePlanId,
  activeCadence,
  onSelectPlan
}) => {
  const [cadence, setCadence] = useState<BillingCadence>(activeCadence);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold text-blue-700">
            Membership Subscriptions
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Flexible tuition plans for independent learners and global teams.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Subscribe for full access across all courses and unlimited verified certificates, or
            stay on Scholar Free and enroll per course.
          </p>
        </div>

        <div
          role="group"
          aria-label="Billing cadence"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          <button
            type="button"
            onClick={() => setCadence('monthly')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              cadence === 'monthly'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setCadence('annual')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              cadence === 'annual'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual · Save 20%
          </button>
        </div>
      </div>

      {/* 3-Column Tier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = activePlanId === plan.id;
          const isFeatured = plan.id === 'pro';
          const price = cadence === 'annual' ? plan.annualPriceUsd : plan.monthlyPriceUsd;

          return (
            <div
              key={plan.id}
              className={`bg-white rounded-xl p-8 flex flex-col justify-between gap-8 ${
                isFeatured
                  ? 'border-2 border-blue-700 shadow-sm'
                  : 'border border-slate-200'
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {plan.name}
                    </h2>
                    {isFeatured && (
                      <span className="text-xs font-semibold text-blue-700">
                        Most Selected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{plan.audience}</p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-500">/ month</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {price === 0
                      ? 'No credit card required'
                      : cadence === 'annual'
                        ? `Billed $${price * 12} annually`
                        : 'Billed monthly · cancel anytime'}
                  </p>
                </div>

                <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <p>
                    <span className="font-semibold text-slate-900">Access:</span>{' '}
                    {plan.courseAccessLimit}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Credentials:</span>{' '}
                    {plan.certificateLimit}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Mentorship:</span>{' '}
                    {plan.supportLevel}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isCurrent}
                onClick={() => onSelectPlan(plan, cadence)}
                className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:cursor-default ${
                  isCurrent
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : isFeatured
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isCurrent ? 'Active Plan' : plan.monthlyPriceUsd === 0 ? 'Switch to Free' : `Add ${plan.name} to Bag`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Concrete Limits Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Membership Limits &amp; Entitlements Matrix
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <th className="py-3.5 px-6">Entitlement</th>
                <th className="py-3.5 px-6">Scholar Free</th>
                <th className="py-3.5 px-6">Global Pro</th>
                <th className="py-3.5 px-6">Team &amp; University</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3.5 px-6 font-medium text-slate-900">Course Catalog</td>
                <td className="py-3.5 px-6 text-slate-600">Preview + Single Purchase</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">All 6 Tracks Included</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">All 6 Tracks Included</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-medium text-slate-900">Verified Certificates</td>
                <td className="py-3.5 px-6 text-slate-600">Included on Purchased Courses</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">Unlimited</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">Unlimited + Co-Branded</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-medium text-slate-900">Learner Seats</td>
                <td className="py-3.5 px-6 font-mono text-slate-600 tabular-nums">1 seat</td>
                <td className="py-3.5 px-6 font-mono text-slate-900 tabular-nums">1 seat</td>
                <td className="py-3.5 px-6 font-mono text-slate-900 tabular-nums">15 seats</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-medium text-slate-900">Shopify &amp; WordPress Pack</td>
                <td className="py-3.5 px-6 text-slate-600">Read-Only Preview</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">Full Theme &amp; Plugin Code</td>
                <td className="py-3.5 px-6 text-slate-900 font-medium">Commercial License</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
