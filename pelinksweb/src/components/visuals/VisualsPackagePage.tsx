"use client";

import React from 'react';
import PelinksVisualsPageTemplate from '../PelinksVisualsPageTemplate';

export default function VisualsPackagePage() {
  const sections = [
    {
      id: 'packaging-design',
      title: 'Packaging Design Systems',
      description: 'Shelf-ready packaging that balances manufacturability with standout shelf presence—built with clear dielines and production specs.',
      bullets: [
        'Retail packaging and product sleeves',
        'Custom dielines and print-ready files',
        'Material guidance for durability and cost',
        'Regulatory and labeling compliance'
      ],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80'
    },
    {
      id: 'kitting',
      title: 'Kitting & Fulfillment Branding',
      description: 'Cohesive unboxing experiences for onboarding kits, press drops, and corporate gifting with protected, branded packaging.',
      bullets: [
        'Onboarding and welcome kits',
        'Press and influencer drops',
        'Protective inserts and foam layouts',
        'Print, finish, and pack-out coordination'
      ],
      image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=1200&q=80'
    },
    {
      id: 'sustainability',
      title: 'Sustainable Packaging Choices',
      description: 'Material-first recommendations that balance sustainability with brand goals—recyclable, reusable, and low-waste options.',
      bullets: [
        'Recyclable and biodegradable substrates',
        'Low-VOC inks and eco coatings',
        'Right-sizing to reduce freight costs',
        'Vendor-ready production packs'
      ],
      image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=1200&q=80'
    }
  ];

  return (
    <PelinksVisualsPageTemplate
      title="Package"
      subtitle="Pelinks Visuals"
      description="Packaging and kitting that look premium on shelves and arrive safely in customers’ hands—ready for production and repeat runs."
      sections={sections}
    />
  );
}
