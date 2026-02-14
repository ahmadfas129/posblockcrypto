'use client';

import { useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function PricingPage() {
  const t = useTranslations();
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const [loading, setLoading] = useState<string | null>(null);

  const plans = [
    {
      id: 'starter',
      name: t('pricing.starter'),
      price: 19,
      features: [
        'Up to 10,000 transactions/month',
        'Basic API access',
        'Email support',
        'Standard security features',
        'Monthly reports',
      ],
    },
    {
      id: 'pro',
      name: t('pricing.pro'),
      price: 49,
      features: [
        'Up to 100,000 transactions/month',
        'Full API access',
        'Priority support 24/7',
        'Advanced security features',
        'Real-time analytics',
        'Custom webhooks',
        'Dedicated account manager',
      ],
      popular: true,
    },
    {
      id: 'enterprise',
      name: t('pricing.enterprise'),
      price: 99,
      features: [
        'Unlimited transactions',
        'Enterprise API access',
        'White-glove support',
        'Enterprise-grade security',
        'Custom integrations',
        'SLA guarantees',
        'On-premise deployment option',
        'Compliance assistance',
      ],
    },
  ];

  const handleSubscribe = async (planId: string) => {
    if (!session) {
      router.push(`/${locale}/login`);
      return;
    }

    setLoading(planId);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Error creating checkout session');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error processing subscription');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">{t('pricing.title')}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glassmorphism p-8 rounded-2xl ${
                plan.popular ? 'border-2 border-gold' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-gold text-primary px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gold mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400 ml-2">{t('pricing.perMonth')}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-gold mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loading === plan.id}
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-gold text-primary hover:opacity-90'
                    : 'bg-primary-light text-gold border-2 border-gold hover:bg-gold/10'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading === plan.id ? 'Processing...' : t('pricing.subscribe')}
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <section className="mt-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-3">Can I change plans later?</h3>
              <p className="text-gray-400">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-400">
                We accept all major credit cards through our secure Stripe payment gateway.
              </p>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-3">Is there a free trial?</h3>
              <p className="text-gray-400">
                We offer a 14-day free trial for all new users. No credit card required for the trial period.
              </p>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-3">Can I cancel anytime?</h3>
              <p className="text-gray-400">
                Yes, you can cancel your subscription at any time. You'll retain access until the end of your billing period.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
