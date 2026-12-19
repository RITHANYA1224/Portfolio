import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { badges } from '../data/portfolioData';

const Badges = () => {
  return (
    <section id="badges" className="py-24 relative bg-warm-ambient bg-dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#101225] border border-[#1F2442] text-[#EC4899] font-sans text-xs font-semibold uppercase tracking-wider mb-3">
            <Award size={14} className="text-[#8B5CF6]" />
            <span>MILESTONE BADGES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#F8FAFC] dark:text-[#F8FAFC] tracking-tight">
            Badges
          </h2>
          <p className="text-[#CBD5E1] text-sm sm:text-base mt-2 font-sans font-normal">
            Earned coding milestones and platform achievement badges.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#EC4899] mt-3 rounded-full" />
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {badges.map((badge, idx) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="warm-card p-6 rounded-3xl flex flex-col items-center text-center group shadow-sm"
            >
              <div className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl bg-[#23201F] border border-[#1F2442] group-hover:border-[#8B5CF6]/60 overflow-hidden flex items-center justify-center transition-all">
                <img
                  src={badge.image}
                  alt={badge.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="mt-4 text-sm sm:text-base font-display font-bold text-[#F8FAFC] group-hover:text-[#EC4899] transition-colors leading-snug">
                {badge.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Badges;
