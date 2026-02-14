'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface Subscription {
  id: string;
  userId: string;
  plan: string;
  status: string;
  amount: number;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
}

interface Stats {
  totalUsers: number;
  totalSubscriptions: number;
  activeSubscriptions: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalSubscriptions: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated' && session?.user?.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [status, session, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, subsRes] = await Promise.all([
          fetch('/api/admin/users'),
          fetch('/api/admin/subscriptions'),
        ]);

        if (usersRes.ok && subsRes.ok) {
          const usersData = await usersRes.json();
          const subsData = await subsRes.json();
          
          setUsers(usersData);
          setSubscriptions(subsData);

          // Calculate stats
          const activeCount = subsData.filter((s: Subscription) => s.status === 'active').length;
          const totalRevenue = subsData
            .filter((s: Subscription) => s.status === 'active')
            .reduce((sum: number, s: Subscription) => sum + s.amount, 0);

          setStats({
            totalUsers: usersData.length,
            totalSubscriptions: subsData.length,
            activeSubscriptions: activeCount,
            totalRevenue: totalRevenue,
          });
        }
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (session?.user?.role === 'ADMIN') {
      fetchData();
    }
  }, [session]);

  if (status === 'loading' || !session || session.user.role !== 'ADMIN') {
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
            <span className="gradient-text">Admin Dashboard</span>
          </h1>
          <p className="text-gray-400 text-lg">Manage users, subscriptions, and monitor revenue</p>
        </motion.div>

        {/* Stats Overview */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-gold">{stats.totalUsers}</p>
                </div>
                <div className="text-4xl">👥</div>
              </div>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total Subscriptions</p>
                  <p className="text-3xl font-bold text-gold">{stats.totalSubscriptions}</p>
                </div>
                <div className="text-4xl">📊</div>
              </div>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Active Subscriptions</p>
                  <p className="text-3xl font-bold text-green-500">{stats.activeSubscriptions}</p>
                </div>
                <div className="text-4xl">✅</div>
              </div>
            </div>
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-gold">${stats.totalRevenue}</p>
                </div>
                <div className="text-4xl">💰</div>
              </div>
            </div>
          </div>
        </section>

        {/* User Management */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gold mb-6">User Management</h2>
          <div className="glassmorphism rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-light">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                        Loading users...
                      </td>
                    </tr>
                  ) : users.length > 0 ? (
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-primary-light/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-300">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{user.email}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'ADMIN' 
                              ? 'bg-gold/20 text-gold' 
                              : 'bg-teal/20 text-teal-light'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Subscription Management */}
        <section>
          <h2 className="text-2xl font-bold text-gold mb-6">Subscription Management</h2>
          <div className="glassmorphism rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-light">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">User</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Plan</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                        Loading subscriptions...
                      </td>
                    </tr>
                  ) : subscriptions.length > 0 ? (
                    subscriptions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-primary-light/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-300">{sub.user.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{sub.user.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{sub.plan}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">${sub.amount}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            sub.status === 'active' 
                              ? 'bg-green-500/20 text-green-500' 
                              : sub.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-500'
                              : 'bg-red-500/20 text-red-500'
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                        No subscriptions found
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
