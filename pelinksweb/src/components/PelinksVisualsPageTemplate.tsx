"use client";

import React from 'react';
import { motion } from 'framer-motion';
import PelinksVisualsNavbar from './PelinksVisualsNavbar';

interface Section {
  id: string;
  title: string;
  description: string;
  bullets?: string[];
  image?: string;
  badge?: string;
}

interface PelinksVisualsPageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  sections: Section[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
};

export default function PelinksVisualsPageTemplate({
  title,
  subtitle,
  description,
  sections,
  primaryCta = { label: 'Request a Consultation', href: '/contact' },
  secondaryCta = { label: 'View Gallery', href: '/pelinks-visuals/gallery' }
}: PelinksVisualsPageTemplateProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#002235]">
      <PelinksVisualsNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#E6F3F8]" />
          <div className="absolute -top-24 -right-16 w-80 h-80 lg:w-[26rem] lg:h-[26rem] bg-[#007EA7]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -left-10 w-64 h-64 lg:w-[22rem] lg:h-[22rem] bg-[#003459]/8 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-4xl space-y-6">
            <p className="inline-flex items-center gap-2 px-4 py-2 bg-[#007EA7]/10 border border-[#007EA7]/20 rounded-full text-sm font-semibold text-[#003459]">
              {subtitle}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#003459]">
              {title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-3xl">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={primaryCta.href}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#007EA7] text-white font-semibold rounded-lg hover:bg-[#006891] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {primaryCta.label}
              </a>
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white border-2 border-[#003459] text-[#003459] font-semibold rounded-lg hover:bg-[#003459] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {secondaryCta.label}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid gap-10 lg:gap-12">
          {sections.map((section) => (
            <motion.div
              key={section.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
              id={section.id}
            >
              <div className="p-8 lg:col-span-3 space-y-4">
                {section.badge && (
                  <span className="inline-flex px-3 py-1 text-xs font-semibold text-[#007EA7] bg-[#007EA7]/10 rounded-full">
                    {section.badge}
                  </span>
                )}
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003459]">{section.title}</h2>
                <p className="text-gray-700 leading-relaxed">{section.description}</p>
                {section.bullets && (
                  <ul className="grid sm:grid-cols-2 gap-2 text-gray-700">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#007EA7] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="h-full lg:col-span-2 bg-gradient-to-br from-[#E6F3F8] to-white flex items-center justify-center p-6">
                {section.image ? (
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-72 object-cover rounded-xl shadow-lg"
                  />
                ) : (
                  <div className="w-full h-72 rounded-xl bg-[#007EA7]/10 border border-dashed border-[#007EA7]/30 flex items-center justify-center text-[#003459] font-semibold">
                    Visual placeholder
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#002235] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2026 Pelinks Visuals. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
