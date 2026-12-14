"use client";

import React from 'react';
import PelinksVisualsPageTemplate from '../PelinksVisualsPageTemplate';

export default function VisualsPrintPage() {
  const sections = [
    {
      id: 'large-format',
      title: 'Large Format & OOH',
      description: 'High-impact large format prints engineered for durability—perfect for billboards, retail windows, trade shows, and building wraps.',
      bullets: [
        'Billboards, banners, and transit advertising',
        'Window graphics and building wraps',
        'Event backdrops and step-and-repeat walls',
        'UV-resistant inks and weatherproof materials'
      ],
      image: 'https://images.unsplash.com/photo-1500336624523-d727130c3328?w=1200&q=80'
    },
    {
      id: 'corporate-print',
      title: 'Corporate & Marketing Print',
      description: 'Polished print kits for sales teams and executives—aligned to your brand and ready for meetings, pitches, and client gifting.',
      bullets: [
        'Brochures, lookbooks, and sales decks',
        'Business cards, folders, and letterheads',
        'Presentation kits and pitch materials',
        'Premium finishes: foils, emboss, soft-touch'
      ],
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1200&q=80'
    },
    {
      id: 'events',
      title: 'Events & Activations',
      description: 'Fast-turn event branding—from directional signage to immersive brand moments that guide and delight attendees.',
      bullets: [
        'Expo booths and modular displays',
        'Pop-up retail kits and kiosks',
        'Directional and safety signage for venues',
        'Merch, lanyards, and credentials'
      ],
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80'
    }
  ];

  return (
    <PelinksVisualsPageTemplate
      title="Print"
      subtitle="Pelinks Visuals"
      description="From large format to executive print kits, we deliver production-ready assets that stay sharp in the real world and on tight timelines."
      sections={sections}
    />
  );
}
