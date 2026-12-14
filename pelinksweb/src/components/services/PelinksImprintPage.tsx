import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  ['Large Format Printing', 'Banners, backdrops, and large-format graphics for events and public-facing spaces.'],
  ['Business Cards & Brochures', 'Printed materials for introductions, presentations, and sales conversations.'],
  ['Event Branding Materials', 'Coordinate the printed pieces your guests see throughout an event.'],
  ['Branded Gift Items', 'Put your brand on promotional gifts for clients, staff, and event attendees.'],
  ['Corporate Stationery', 'Bring a consistent look to the printed materials your team uses every day.'],
  ['Custom Apparel', 'Branded clothing for teams, campaigns, and events.'],
];

export default function PelinksImprintPage() {
  return (
    <div className="min-h-screen bg-white text-left text-[#003459]">
      <header className="border-b border-[#003459]/15">
        <nav aria-label="Pelinks Imprint" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 sm:px-8">
          <a href="#imprint-home" className="py-2 text-xl font-bold">Pelinks Imprint</a>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold sm:gap-x-8">
            <a href="#imprint-services" className="py-2 hover:underline">Print services</a>
            <a href="#imprint-enquiries" className="py-2 hover:underline">Enquiries</a>
            <Link to="/" className="py-2 hover:underline">Pelinks Synergy</Link>
          </div>
        </nav>
      </header>

      <main id="imprint-home" className="bg-white text-[#003459]">
        <section className="bg-[#001829] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#85d7ef]">A Pelinks Synergy brand</p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">Printing &amp; promotional solutions</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                From business cards and brochures to large-format graphics and event materials. Printed in Lagos, with delivery across Nigeria.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#imprint-enquiries" className="inline-flex rounded-lg bg-[#007EA7] px-5 py-3 font-semibold text-white hover:bg-[#006891]">Request a print quote</a>
                <a href="/imprint/" className="inline-flex rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10">
                  Visit the Pelinks Imprint website
                </a>
              </div>
            </div>
            <figure className="overflow-hidden rounded-xl bg-white">
              <img src="/QR%20Code%20Table%20Tent.jpg" alt="Printed QR code table tent" className="max-h-[28rem] w-full object-contain" fetchPriority="high" />
            </figure>
          </div>
        </section>

        <section id="imprint-services" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Print services</h2>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, description]) => (
              <li key={title} className="border-t border-[#003459]/20 pt-5">
                <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                <p className="leading-relaxed text-[#003459]/85">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="imprint-enquiries" className="bg-[#F5F5F5]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-12 sm:px-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold">Tell us what you need printed</h2>
              <p className="mt-3 leading-relaxed">Include the print type, size, quantity, delivery location, and deadline so the team can prepare a quote.</p>
            </div>
            <a href="mailto:hello@pelinks.com.ng?subject=Pelinks%20Imprint%20quote%20request" className="inline-flex rounded-lg bg-[#003459] px-5 py-3 font-semibold text-white hover:bg-[#002D4A]">Email your print brief</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#003459]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-sm sm:px-8">
          <span>Pelinks Imprint</span>
          <Link to="/" className="font-semibold hover:underline">Part of Pelinks Synergy</Link>
        </div>
      </footer>
    </div>
  );
}
