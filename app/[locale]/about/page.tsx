'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function AboutPage() {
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
            <span className="gradient-text">About PosBlockCrypto</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Building the future of blockchain infrastructure with cutting-edge technology and innovation
          </p>
        </motion.div>

        {/* Mission Section */}
        <section className="mb-20">
          <div className="glassmorphism p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-gold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              At PosBlockCrypto, we're on a mission to democratize access to blockchain technology and create a more decentralized, secure, and efficient financial future. Our proof-of-stake platform is designed to provide enterprise-grade infrastructure while maintaining the core principles of decentralization and transparency.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              We believe that blockchain technology has the power to transform industries and create new opportunities for innovation. That's why we're committed to building tools and infrastructure that make it easier for developers, enterprises, and individuals to participate in the blockchain ecosystem.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Our Core Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glassmorphism p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Security First</h3>
              <p className="text-gray-400">
                We prioritize the security of our platform and our users' assets above all else, implementing industry-leading security protocols.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Decentralization</h3>
              <p className="text-gray-400">
                We believe in the power of distributed systems and work to promote true decentralization in all aspects of our platform.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Innovation</h3>
              <p className="text-gray-400">
                We continuously push the boundaries of what's possible with blockchain technology, driving innovation in the space.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Why Choose Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-4">🎯 Proven Track Record</h3>
              <p className="text-gray-400">
                With years of experience in blockchain technology, our team has successfully delivered multiple high-performance systems trusted by thousands of users worldwide.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-4">⚡ Lightning Fast</h3>
              <p className="text-gray-400">
                Our optimized infrastructure ensures transactions are processed in under 1 second with guaranteed finality and minimal fees.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-4">🔐 Enterprise Security</h3>
              <p className="text-gray-400">
                Military-grade encryption, regular security audits, and compliance with international standards ensure your assets are always protected.
              </p>
            </div>
            <div className="glassmorphism p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-gold mb-4">🌍 Global Community</h3>
              <p className="text-gray-400">
                Join our vibrant community of developers, validators, and enterprises building the next generation of decentralized applications.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section>
          <div className="glassmorphism p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              <span className="gradient-text">Platform Statistics</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">1M+</div>
                <div className="text-gray-400">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">$500M+</div>
                <div className="text-gray-400">Total Value Locked</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">500K+</div>
                <div className="text-gray-400">Validators</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">99.99%</div>
                <div className="text-gray-400">Uptime</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
