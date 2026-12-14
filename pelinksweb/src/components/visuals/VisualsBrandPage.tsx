"use client";

import React from 'react';
import PelinksVisualsPageTemplate from '../PelinksVisualsPageTemplate';

export default function VisualsBrandPage() {
  const sections = [
    {
      id: 'brand-strategy',
      title: 'Brand Strategy & Positioning',
      description: 'We design brand systems that translate seamlessly into signage, environments, and digital displays—ensuring your identity feels consistent across every touchpoint.',
      bullets: [
        'Visual identity systems tailored for signage',
        'Retail, hospitality, and corporate brand playbooks',
        'Tone of voice and messaging guides',
        'Launch-ready collateral and print kits'
      ],
      image: 'https://images.unsplash.com/photo-1522198428577-44e8a36e1209?w=1200&q=80'
    },
    {
      id: 'experience',
      title: 'Environmental & Retail Experience',
      description: 'Bring your spaces to life with cohesive wayfinding, feature walls, and experiential brand zones that make navigation effortless and memorable.',
      bullets: [
        'Wayfinding systems that match your brand',
        'Feature walls, murals, and experiential zones',
        'Reception, lobby, and showroom branding',
        'ADA-friendly layouts and accessibility-first design'
      ],
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80'
    },
    {
      id: 'signage',
      title: 'Signature Signage Programs',
      description: 'From LED marquees to refined architectural lettering, we craft signage that amplifies your brand presence while surviving real-world conditions.',
      bullets: [
        'Channel letters, pylons, and fascia signage',
        'Campus and multi-site signage standards',
        'Lighting specs and material boards',
        'Durability-first engineering for Nigerian climate'
      ],
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80'
    }
  ];

  return (
    <PelinksVisualsPageTemplate
      title="Brand"
      subtitle="Pelinks Visuals"
      description="We create brands that deeply connect with audiences—built to look outstanding on signage, in spaces, and across every visual surface."
      sections={sections}
    />
  );
}
