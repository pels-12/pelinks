"use client";

import React from 'react';
import PelinksVisualsPageTemplate from '../PelinksVisualsPageTemplate';

export default function VisualsSolutionsPage() {
  const sections = [
    {
      id: 'signage-systems',
      title: 'Signage Systems',
      description: 'Internal and external signage programs—fascias, pylons, totems, and illuminated letters engineered for durability and legibility in any environment.',
      bullets: [
        'Fabrication for external and internal placements',
        'Illuminated letters, fascias, pylons, and totems',
        'Weatherized finishes and mounting details',
        'Survey-to-install with QA sign-off'
      ],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
      badge: 'Core'
    },
    {
      id: 'smart-displays',
      title: 'Smart Displays & LED Systems',
      description: 'High-brightness indoor and outdoor LED displays engineered for clarity, energy efficiency, and remote content updates.',
      bullets: [
        'Indoor/outdoor LED walls and tickers',
        'Remote content scheduling and monitoring',
        'Ambient light tuning and brightness controls',
        'Rigging, mounting, and safety engineering'
      ],
      image: 'https://images.unsplash.com/photo-1509222915807-0e0f27c0a843?w=1200&q=80',
      badge: 'Featured'
    },
    {
      id: 'visual-branding',
      title: 'Visual Branding & Experiential',
      description: 'Immersive visual systems—feature walls, illuminated signage, and environmental graphics that keep brand consistency tight.',
      bullets: [
        'Illuminated channel letters and fascia signage',
        'Environmental graphics and murals',
        'Retail and hospitality brand rollouts',
        'Material boards and finish schedules'
      ],
      image: 'https://images.unsplash.com/photo-1529429617124-aee711a3a831?w=1200&q=80'
    },
    {
      id: 'fit-out',
      title: 'Total Interior Fit-Out',
      description: 'Showrooms and retail environments delivered as turnkey brand spaces. Joinery, furniture, POS, and finishes coordinated by one team.',
      bullets: [
        'Layout, joinery, and furniture production',
        'POS fixtures and experiential corners',
        'Material boards with budget options',
        'Fast-track rollout playbooks'
      ],
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80'
    },
    {
      id: 'installation',
      title: 'Installation & Fabrication',
      description: 'Fabrication-to-install crews that manage surveys, permits, structural checks, and clean handover documentation.',
      bullets: [
        'Site survey, permitting, and HSE compliance',
        'Metal fabrication, welding, and cladding',
        'Electrical and data routing for displays',
        'Post-install QA and as-built documentation'
      ],
      image: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=1200&q=80'
    },
    {
      id: 'building-cladding',
      title: 'Building Cladding',
      description: 'ACP and stainless cladding systems for sleek, long-life facades. Precision fabrication, weatherproof assembly, and clean detailing.',
      bullets: [
        'ACP and stainless fabrication with large-format capability',
        'Subframe engineering and waterproofing details',
        'Clean seams, corner terminations, and panel alignment',
        'On-site install crews with HSE compliance'
      ],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80'
    },
    {
      id: 'maintenance',
      title: 'Maintenance & SLA Support',
      description: 'Keep displays and signage performing with preventive maintenance schedules and rapid-response repair protocols.',
      bullets: [
        'Preventive maintenance playbooks',
        'LED calibration and pixel repair',
        'Cleaning, repainting, and re-lamination',
        'On-call response with defined SLAs'
      ],
      image: 'https://images.unsplash.com/photo-1503389152951-9f343605f61e?w=1200&q=80'
    },
    {
      id: 'pricing',
      title: 'Transparent Pricing & Scoping',
      description: 'Clear, phased estimates with options by material, finish, and lighting so you can decide quickly and stay on budget.',
      bullets: [
        'Side-by-side material options',
        'Value engineering without brand loss',
        'Lead-time and logistics planning',
        'Capex/opex-friendly payment options'
      ],
      image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=1200&q=80'
    },
    {
      id: 'portfolio',
      title: 'Portfolio Showcase',
      description: 'Curated casework across retail, corporate, hospitality, and public spaces—see how we scale consistency across sites.',
      bullets: [
        'Retail chains and banking networks',
        'Corporate HQ and campuses',
        'Hospitality, F&B, and entertainment',
        'Public sector wayfinding and safety'
      ],
      image: 'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?w=1200&q=80'
    },
    {
      id: 'partners',
      title: 'Partner Program',
      description: 'Preferred support for agencies, architects, and facility teams—faster estimating, samples, and rollout coordination.',
      bullets: [
        'Dedicated estimator and PM support',
        'Material samples and mockups',
        'National rollout coordination',
        'Joint QA and sign-off checklists'
      ],
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80'
    },
    {
      id: 'wayfinding',
      title: 'Wayfinding Systems',
      description: 'Integrated directional programs—maps, digital directories, and compliant signage that keeps people moving smoothly.',
      bullets: [
        'Interior and exterior wayfinding plans',
        'ADA-compliant typography and contrast',
        'Digital directories and kiosks',
        'Installation playbooks for multi-site'
      ],
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80'
    },
    {
      id: 'vehicle-branding',
      title: 'Vehicle Branding',
      description: 'Fleet wraps and graphics designed to stay bold under sun and rain—clean installs with protective coatings.',
      bullets: [
        'Full and partial wraps for fleets',
        'Reflective and high-visibility options',
        'Surface prep and paint-safe installs',
        'Protective laminates for longevity'
      ],
      image: 'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?w=1200&q=80'
    }
  ];

  return (
    <PelinksVisualsPageTemplate
      title="Solutions"
      subtitle="Pelinks Visuals"
      description="Everything you need for signage, cladding, and experiential visuals—from design and fabrication to installation, pricing, and long-term support."
      sections={sections}
    />
  );
}
