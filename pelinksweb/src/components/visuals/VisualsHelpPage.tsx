"use client";

import React from 'react';
import PelinksVisualsPageTemplate from '../PelinksVisualsPageTemplate';

export default function VisualsHelpPage() {
  const sections = [
    {
      id: 'about',
      title: 'About Pelinks Visuals',
      description: 'Pelinks Visuals delivers end-to-end signage, cladding, and experiential brand solutions across Nigeria—combining design, fabrication, and installation under one roof.',
      bullets: [
        'Lagos-based, serving national rollouts',
        'Multi-disciplinary fabrication crew',
        'ISO-informed processes and QA',
        'Dedicated project managers per site'
      ],
      image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80'
    },
    {
      id: 'company',
      title: 'Company Info',
      description: 'Registered Nigerian entity with safety-first field teams and vetted subcontractors for specialized installs.',
      bullets: [
        'HSE-compliant site operations',
        'Vendor and partner onboarding',
        'Insured field teams and equipment',
        'Documented QA and as-builts'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80'
    },
    {
      id: 'support',
      title: 'Online Support',
      description: 'Ticketed support with clear SLAs for LED displays, signage repairs, and brand refresh requests.',
      bullets: [
        'Support desk with tracked SLAs',
        'Remote troubleshooting for displays',
        'Spare parts and replacements',
        'Maintenance scheduling and reports'
      ],
      image: 'https://images.unsplash.com/photo-1497493292307-31c376b6e479?w=1200&q=80'
    },
    {
      id: 'faqs',
      title: 'FAQs',
      description: 'Quick answers to the most common project questions—from timelines and pricing to materials and maintenance.',
      bullets: [
        'Typical timelines by project type',
        'Material and finish recommendations',
        'What affects pricing and lead times',
        'How we handle approvals and revisions'
      ],
      image: 'https://images.unsplash.com/photo-1484882918957-e9ba0c07b8ca?w=1200&q=80'
    },
    {
      id: 'guidelines',
      title: 'Visual Design Guidelines',
      description: 'Simple guardrails that keep signage legible, compliant, and on-brand—ready for fabrication and installation.',
      bullets: [
        'Contrast and typography best practices',
        'Lighting, power, and mounting considerations',
        'Permitting, zoning, and approvals',
        'File setup: vectors, color profiles, bleed'
      ],
      image: 'https://images.unsplash.com/photo-1524749292158-7540c2494485?w=1200&q=80'
    },
    {
      id: 'feedback',
      title: 'Submit Feedback',
      description: 'Tell us what worked and what to improve. We tune our process around your feedback and rollout goals.',
      bullets: [
        'Post-install reviews and checklists',
        'Quality and timeline feedback loops',
        'Support responsiveness ratings',
        'Continuous improvement actions'
      ],
      image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=1200&q=80'
    }
  ];

  return (
    <PelinksVisualsPageTemplate
      title="Help Desk"
      subtitle="Pelinks Visuals"
      description="Find guidance, FAQs, and support resources for every Pelinks Visuals project—from brand strategy through long-term maintenance."
      sections={sections}
      primaryCta={{ label: 'Open a Support Ticket', href: '/contact' }}
      secondaryCta={{ label: 'Browse Solutions', href: '/pelinks-visuals/solutions' }}
    />
  );
}
