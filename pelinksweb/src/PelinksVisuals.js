import React from 'react';
import PelinksVisualsNavbar from './components/PelinksVisualsNavbar';
import PelinksVisualsHero from './components/PelinksVisualsHero';
import PelinksVisualsServices from './components/PelinksVisualsServices';

const PelinksVisuals = () => {
  const trustMarks = ['Hyundai', 'KFC', 'Mitsubishi', 'YMCA', 'HSBC'];
  const industries = [
    { label: 'Automotive', href: '/industries/manufacturing' },
    { label: 'Retail', href: '/industries/retail' },
    { label: 'Hospitality', href: '/industries/hospitality' },
    { label: 'Corporate', href: '/industries/government' },
    { label: 'Energy', href: '/industries/oil-gas' },
    { label: 'Education', href: '/industries/education' },
    { label: 'Healthcare', href: '/industries/healthcare' },
    { label: 'Banking', href: '/industries/banking' },
  ];

  const caseStudies = [
    {
      brand: 'Renault',
      title: 'National showroom fascia and pylon rollout',
      location: 'Nigeria & Ghana',
      href: '/pelinks-visuals/gallery'
    },
    {
      brand: 'HSBC',
      title: 'High-rise wayfinding and branch signage',
      location: 'Lagos Island',
      href: '/pelinks-visuals/gallery'
    },
    {
      brand: 'Hyundai',
      title: 'Dealer identity refresh with cladding',
      location: 'Abuja',
      href: '/pelinks-visuals/gallery'
    }
  ];

  const testimonials = [
    {
      quote: 'Their expertise and advice made our rollout seamless. Professional and efficient team on every site.',
      name: 'Andy W.',
      title: 'Communications Lead, Non-profit'
    },
    {
      quote: 'On time, on budget, and the signage looks fantastic against our brand palette.',
      name: 'John B.',
      title: 'Retail Operations, QSR Group'
    },
    {
      quote: 'A partner we brief and the job just gets done—no follow-up needed.',
      name: 'Alan R.',
      title: 'Franchising Manager, Automotive'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <PelinksVisualsNavbar />
      
      {/* Hero Section */}
      <PelinksVisualsHero />

      {/* Trust Strip */}
      <section className="bg-white py-8 px-6 border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="text-sm font-semibold text-[#003459]">Trusted by:</span>
          {trustMarks.map((mark) => (
            <span key={mark} className="px-3 py-1 text-sm text-gray-600 bg-[#F5F5F5] border border-gray-200 rounded-full shadow-sm">
              {mark}
            </span>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <PelinksVisualsServices />

      {/* Industries */}
      <section className="bg-white py-16 px-6 border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 mb-8">
            <p className="text-sm font-semibold text-[#007EA7]">Industries</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#003459]">Built for multi-sector rollouts</h2>
            <p className="text-gray-600 max-w-3xl">From automotive showrooms to retail networks, we standardize specifications, fabricate in-house, and install with consistent quality control.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <a
                key={industry.label}
                href={industry.href}
                className="px-4 py-2 rounded-full border border-[#003459]/20 text-[#003459] bg-[#F5F5F5] hover:bg-[#003459] hover:text-white transition-colors"
              >
                {industry.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-[#001829] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-3 mb-10">
            <p className="text-sm font-semibold text-[#4FD1FF]">Featured Work</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Global brand implementation, delivered locally</h2>
            <p className="text-[#BFC7CE] max-w-3xl">Selected rollouts showing exterior signage, interior fit-out, and cladding executed under tight timelines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((item) => (
              <a
                key={item.brand}
                href={item.href}
                className="group bg-[#02223A] border border-[#0A3554] rounded-xl p-6 hover:border-[#4FD1FF] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#4FD1FF] uppercase">Case Study</span>
                  <span className="text-sm text-[#BFC7CE]">{item.location}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#4FD1FF]">{item.brand}</h3>
                <p className="text-[#D9E4EC] leading-relaxed">{item.title}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-[#4FD1FF] font-semibold">
                  View work
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-3 mb-8">
            <p className="text-sm font-semibold text-[#007EA7]">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#003459]">What clients say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div key={idx} className="bg-[#F5F5F5] border border-gray-200 rounded-xl p-6 shadow-sm">
                <p className="text-gray-700 leading-relaxed mb-4">“{item.quote}”</p>
                <p className="text-[#003459] font-semibold">{item.name}</p>
                <p className="text-gray-500 text-sm">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#003459] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#4FD1FF]">Ready to roll out?</p>
            <h2 className="text-3xl font-bold">Let’s deliver your next signage or cladding project.</h2>
            <p className="text-[#D9E4EC] mt-2">One team from survey to install, across Nigeria and the region.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#003459] font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
            >
              Get a quote
            </a>
            <a
              href="/pelinks-visuals/gallery"
              className="px-6 py-3 rounded-lg border border-white text-white font-semibold hover:bg-white hover:text-[#003459] transition"
            >
              View our work
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#002235] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 Pelinks Visuals. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PelinksVisuals;
