'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function TechnologyPage() {
  const t = useTranslations();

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
            <span className="gradient-text">{t('technology.title')}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('technology.description')}
          </p>
        </motion.div>

        {/* Proof of Stake Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="glassmorphism p-12 rounded-2xl">
              <h2 className="text-3xl font-bold text-gold mb-6">Proof of Stake Consensus</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                Our advanced proof-of-stake consensus mechanism provides unparalleled security, speed, and energy efficiency. Unlike traditional proof-of-work systems, our PoS protocol reduces energy consumption by 99.95% while maintaining the highest levels of security.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Validators stake their tokens to participate in block production, ensuring that malicious actors have significant financial incentives to act honestly. This creates a self-regulating network that becomes more secure as it grows.
              </p>
            </div>
            <div className="space-y-6">
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">⚡</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gold mb-2">Instant Finality</h3>
                    <p className="text-gray-400">Transactions are finalized in under 1 second with absolute certainty</p>
                  </div>
                </div>
              </div>
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">🌱</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gold mb-2">Eco-Friendly</h3>
                    <p className="text-gray-400">99.95% less energy consumption compared to PoW blockchains</p>
                  </div>
                </div>
              </div>
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">🔒</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gold mb-2">Byzantine Fault Tolerant</h3>
                    <p className="text-gray-400">Resistant to malicious actors and network failures</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Technical Architecture</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Multi-Layer Design</h3>
              <p className="text-gray-400 mb-4">
                Our architecture separates consensus, execution, and data availability layers for optimal performance and security.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Consensus Layer: BFT-based finality</li>
                <li>• Execution Layer: EVM-compatible smart contracts</li>
                <li>• Data Layer: Distributed storage system</li>
              </ul>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Scalability Solutions</h3>
              <p className="text-gray-400 mb-4">
                Advanced sharding and parallel execution enable horizontal scaling to millions of TPS.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Dynamic sharding mechanism</li>
                <li>• Parallel transaction execution</li>
                <li>• State-of-the-art compression</li>
              </ul>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Security Features</h3>
              <p className="text-gray-400 mb-4">
                Military-grade cryptography and continuous security audits ensure maximum protection.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Ed25519 signature scheme</li>
                <li>• Regular third-party audits</li>
                <li>• Bug bounty program</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="mb-20">
          <div className="glassmorphism p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              <span className="gradient-text">Performance Metrics</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-gold mb-3">1,000,000+</div>
                <div className="text-gray-400 text-lg">TPS Capacity</div>
                <div className="text-sm text-gray-500 mt-2">Theoretical maximum throughput</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-gold mb-3">&lt;1s</div>
                <div className="text-gray-400 text-lg">Finality Time</div>
                <div className="text-sm text-gray-500 mt-2">Absolute transaction certainty</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-gold mb-3">$0.0001</div>
                <div className="text-gray-400 text-lg">Avg. Fee</div>
                <div className="text-sm text-gray-500 mt-2">Per transaction cost</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-gold mb-3">99.99%</div>
                <div className="text-gray-400 text-lg">Uptime SLA</div>
                <div className="text-sm text-gray-500 mt-2">Guaranteed availability</div>
              </div>
            </div>
          </div>
        </section>

        {/* Developer Tools */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Developer Tools & SDKs</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-2xl font-semibold text-gold mb-4">📚 Comprehensive SDKs</h3>
              <p className="text-gray-400 mb-6">
                Build powerful dApps with our feature-rich SDKs available in multiple programming languages.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">JavaScript/TypeScript SDK</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Python SDK</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Go SDK</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Rust SDK</span>
                </div>
              </div>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-2xl font-semibold text-gold mb-4">🔧 Developer Infrastructure</h3>
              <p className="text-gray-400 mb-6">
                Everything you need to build, test, and deploy blockchain applications at scale.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">RPC & WebSocket APIs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Block Explorer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Testing Framework</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gold">→</span>
                  <span className="text-gray-300">Smart Contract IDE</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
