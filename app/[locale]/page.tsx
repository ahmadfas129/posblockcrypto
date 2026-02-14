'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function HomePage() {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const features = [
    {
      icon: '⚡',
      title: t('features.feature1.title'),
      description: t('features.feature1.description'),
    },
    {
      icon: '🔒',
      title: t('features.feature2.title'),
      description: t('features.feature2.description'),
    },
    {
      icon: '📈',
      title: t('features.feature3.title'),
      description: t('features.feature3.description'),
    },
    {
      icon: '🌱',
      title: t('features.feature4.title'),
      description: t('features.feature4.description'),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark opacity-50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="gradient-text">{t('hero.title')}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href={`/${locale}/pricing`}
              className="px-8 py-4 bg-gradient-gold text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity text-lg"
            >
              {t('hero.cta')}
            </Link>
            <Link
              href={`/${locale}/about`}
              className="px-8 py-4 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold/10 transition-colors text-lg"
            >
              {t('hero.learnMore')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">{t('features.title')}</span>
            </h2>
            <p className="text-xl text-gray-400">{t('features.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glassmorphism p-6 rounded-xl hover:border-gold/30 transition-colors"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-conic from-gold/10 via-transparent to-teal/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">{t('technology.title')}</span>
              </h2>
              <p className="text-xl text-gray-400 mb-6">{t('technology.subtitle')}</p>
              <p className="text-gray-300 leading-relaxed">{t('technology.description')}</p>
              <Link
                href={`/${locale}/technology`}
                className="inline-block mt-8 px-6 py-3 bg-gradient-gold text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                {t('hero.learnMore')}
              </Link>
            </div>
            <div className="relative">
              <div className="glassmorphism p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-dark p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-gold mb-2">99.99%</div>
                    <div className="text-sm text-gray-400">Uptime</div>
                  </div>
                  <div className="bg-gradient-dark p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-gold mb-2">1M+</div>
                    <div className="text-sm text-gray-400">Transactions</div>
                  </div>
                  <div className="bg-gradient-dark p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-gold mb-2">&lt;1s</div>
                    <div className="text-sm text-gray-400">Finality</div>
                  </div>
                  <div className="bg-gradient-dark p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-gold mb-2">24/7</div>
                    <div className="text-sm text-gray-400">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-24 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">{t('ecosystem.title')}</span>
          </h2>
          <p className="text-xl text-gray-400 mb-6">{t('ecosystem.subtitle')}</p>
          <p className="text-gray-300 max-w-3xl mx-auto mb-12">{t('ecosystem.description')}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">👨‍💻</div>
              <h3 className="text-xl font-semibold text-gold mb-3">Developers</h3>
              <p className="text-gray-400">Build next-gen dApps with our comprehensive SDK</p>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-gold mb-3">Validators</h3>
              <p className="text-gray-400">Secure the network and earn rewards</p>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-semibold text-gold mb-3">Enterprises</h3>
              <p className="text-gray-400">Scale your business with blockchain technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-gold opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Join thousands of users who trust PosBlockCrypto for their staking needs
          </p>
          <Link
            href={`/${locale}/pricing`}
            className="inline-block px-12 py-4 bg-gradient-gold text-primary font-bold rounded-lg hover:opacity-90 transition-opacity text-lg"
          >
            {t('hero.cta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
