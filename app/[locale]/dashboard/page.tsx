'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Subscription {
  id: string;
  plan: string;
  status: string;
  amount: number;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const response = await fetch('/api/subscriptions');
        if (response.ok) {
          const data = await response.json();
          setSubscriptions(data);
        }
      } catch (error) {
        console.error('Error fetching subscriptions:', error);
      } finally {
        setLoading(false);
      }
    };

    if (session) {
      fetchSubscriptions();
    }
  }, [session]);

  if (status === 'loading' || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gold text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t('dashboard.welcome')}, {session.user.name}!</span>
          </h1>
          <p className="text-gray-400 text-lg">Manage your account and subscriptions</p>
        </motion.div>

        {/* Profile Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gold mb-6">{t('dashboard.profile')}</h2>
          <div className="glassmorphism p-8 rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <div className="text-lg text-white">{session.user.name}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <div className="text-lg text-white">{session.user.email}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Role</label>
                <div className="text-lg text-white">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    session.user.role === 'ADMIN' 
                      ? 'bg-gold/20 text-gold' 
                      : 'bg-teal/20 text-teal-light'
                  }`}>
                    {session.user.role}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Member Since</label>
                <div className="text-lg text-white">
                  {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subscription Status */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gold mb-6">{t('dashboard.subscription')}</h2>
          {loading ? (
            <div className="glassmorphism p-8 rounded-2xl text-center text-gray-400">
              Loading subscriptions...
            </div>
          ) : subscriptions.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {subscriptions.map((sub) => (
                <div key={sub.id} className="glassmorphism p-8 rounded-2xl">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{sub.plan} Plan</h3>
                      <p className="text-gray-400">
                        Status: <span className={`font-semibold ${
                          sub.status === 'active' ? 'text-green-500' : 'text-yellow-500'
                        }`}>{sub.status}</span>
                      </p>
                      <p className="text-gray-400 mt-1">
                        Subscribed on: {new Date(sub.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <div className="text-3xl font-bold text-gold">${sub.amount}/mo</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glassmorphism p-8 rounded-2xl text-center">
              <p className="text-gray-400 mb-4">You don't have any active subscriptions</p>
              <a
                href="/pricing"
                className="inline-block px-6 py-3 bg-gradient-gold text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                View Plans
              </a>
            </div>
          )}
        </section>

        {/* Payment History */}
        <section>
          <h2 className="text-2xl font-bold text-gold mb-6">{t('dashboard.payments')}</h2>
          <div className="glassmorphism rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-light">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Plan</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {subscriptions.length > 0 ? (
                    subscriptions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-primary-light/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">{sub.plan}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">${sub.amount}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            sub.status === 'active' 
                              ? 'bg-green-500/20 text-green-500' 
                              : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                        No payment history available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
