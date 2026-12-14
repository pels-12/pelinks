"use client";

import React from 'react';
import { motion } from 'framer-motion';
import PelinksVisualsNavbar from '../PelinksVisualsNavbar';

const galleryItems = [
  { id: 1, title: 'LED Retail Facade', category: 'LED Displays', image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80' },
  { id: 2, title: 'Corporate Reception Signage', category: 'Branding', image: 'https://images.unsplash.com/photo-1529429617124-aee711a3a831?w=1200&q=80' },
  { id: 3, title: 'Wayfinding Program', category: 'Wayfinding', image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80' },
  { id: 4, title: 'Vehicle Wrap', category: 'Vehicle Branding', image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80' },
  { id: 5, title: 'Cladding & Facade', category: 'Cladding', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80' },
  { id: 6, title: 'Lightbox Corridor', category: 'Lightboxes', image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&q=80' },
  { id: 7, title: 'Channel Letters', category: 'Branding', image: 'https://images.unsplash.com/photo-1529429617124-aee711a3a831?w=1200&q=80' },
  { id: 8, title: 'Hospitality Marquee', category: 'LED Displays', image: 'https://images.unsplash.com/photo-1529429617124-aee711a3a831?w=1200&q=80' }
];

export default function VisualsGalleryPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#002235]">
      <PelinksVisualsNavbar />

      <section className="relative pt-24 pb-12 lg:pt-28 lg:pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#E6F3F8]" />
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#007EA7]/10 border border-[#007EA7]/20 rounded-full text-sm font-semibold text-[#003459]"
          >
            Pelinks Visuals Gallery
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003459]"
          >
            Built to stand out
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-700 max-w-3xl"
          >
            A curated look at signage, cladding, wayfinding, and experiential builds across retail, corporate, hospitality, and public spaces.
          </motion.p>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-md bg-white border border-gray-100"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-2">
                <span className="inline-flex px-3 py-1 text-xs font-semibold text-[#007EA7] bg-[#007EA7]/10 rounded-full">
                  {item.category}
                </span>
                <h3 className="text-lg font-semibold text-[#003459]">{item.title}</h3>
                <p className="text-sm text-gray-600">Durable, high-visibility installs with clean detailing and brand consistency.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="bg-[#002235] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">Need something similar? <a href="/contact" className="text-white font-semibold underline decoration-[#007EA7] decoration-2">Talk to us</a>.</p>
        </div>
      </footer>
    </div>
  );
}
