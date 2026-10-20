'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { Loader2 } from 'lucide-react';

export default function EnglishHome() {
  // CFM Calculator state
  const [cfmLength, setCfmLength] = useState<number>(4.0);
  const [cfmWidth, setCfmWidth] = useState<number>(3.5);
  const [cfmHeight, setCfmHeight] = useState<number>(3.0);
  const [cfmUsage, setCfmUsage] = useState<number>(18);

  const volumeM3 = cfmLength * cfmWidth * cfmHeight;
  const volumeCuFt = volumeM3 * 35.3147;
  const calculatedCFM = Math.round((volumeCuFt * cfmUsage) / 60);

  let suggestedModel = 'HEX FAN PRO 200';
  let suggestedModelSub = 'Suction capacity up to 600 CFM • Acoustic attenuation < 26dB';
  if (calculatedCFM <= 250) {
    suggestedModel = 'HEX SILENT AIR 150';
    suggestedModelSub = 'Suction capacity up to 280 CFM • Whisper quiet < 22dB';
  } else if (calculatedCFM <= 550) {
    suggestedModel = 'HEX FAN PRO 200';
    suggestedModelSub = 'Suction capacity up to 600 CFM • Acoustic attenuation < 26dB';
  } else if (calculatedCFM <= 920) {
    suggestedModel = 'HEX RAPTOR 900';
    suggestedModelSub = 'Suction capacity up to 920 CFM • High static pressure';
  } else {
    suggestedModel = 'HEX RAPTOR 1300 / TORNADO';
    suggestedModelSub = 'Extreme capacity up to 1,350 CFM • Heavy industrial rating';
  }

  // Consultation form state
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [activeWaterCategory, setActiveWaterCategory] = useState(0);

  return (
    <div className="en-home w-full" dir="ltr">
      {/* ================= SECTION 0: HERO ================= */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-8 pb-12 sm:py-12 md:py-space-xl">
        <div className="absolute -top-32 left-1/4 w-[320px] h-[320px] sm:w-[580px] sm:h-[580px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-10 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Visual Centerpiece 3D Mockup Frame (5 Cols) on Left in English Screenshot */}
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="relative w-full rounded-xl overflow-hidden bg-surface-container-low shadow-[0_20px_50px_rgba(15,23,42,0.08)] p-2">
                <div className="relative w-full aspect-[4/4] sm:aspect-[4/4.8] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <Image
                    src="/assets/hero.webp"
                    alt="High-tech industrial rendering of advanced HVAC ducted ventilation fans"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Tech overlay HUD */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent flex flex-col justify-between p-space-md">
                    <div className="flex items-center justify-between w-full">
                      <span className="font-label-technical text-label-technical px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-md">
                        SYS.REV // 2025.4
                      </span>
                      <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-bold">
                        ONLINE ACTIVE
                      </span>
                    </div>
                    <div className="space-y-space-xs bg-surface-container-high/90 backdrop-blur-md p-space-sm rounded-lg shadow-xl">
                      <div className="flex items-center justify-between text-tertiary">
                        <span className="font-body-sm text-body-sm text-on-surface font-semibold">
                          Synchronized Airflow Efficiency
                        </span>
                        <span className="font-label-technical text-label-technical text-secondary">98.4%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden flex">
                        <div className="h-full bg-primary-container w-[72%]"></div>
                        <div className="h-full bg-secondary w-[20%]"></div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-label-metric text-[10px] sm:text-label-metric text-tertiary pt-1">
                        <span>1,300 CFM MAX</span>
                        <span className="text-on-surface font-semibold">&lt; 28 dB SILENT</span>
                        <span>SASO REG. SA-889</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Metric Tag */}
                <div className="absolute -bottom-4 left-3 sm:-left-4 bg-surface-container-high p-space-sm rounded-lg shadow-2xl flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">Approved for Major Projects</span>
                    <span className="font-label-metric text-label-metric text-tertiary">NEOM • RIYADH METRO</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column: Text copy & CTAs (7 Cols) on Right */}
            <div className="lg:col-span-7 flex flex-col items-start gap-space-md order-1 lg:order-2">
              {/* Top Sub-Badge */}
              {/* <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface shadow-[0_0_24px_rgba(245,166,35,0.18)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
                <span className="font-label-technical text-[11px] sm:text-label-technical text-secondary uppercase font-bold tracking-wider">
                  OPTIMAL PERFORMANCE
                </span>
              </div> */}

              {/* Highlight Subheadline in Warm Gold */}
              <p className="font-headline-md text-headline-sm sm:text-headline-md text-secondary font-bold tracking-tight">
                A more harmonious value proposition, where design quality meets performance efficiency.
              </p>

              {/* Main H1 Title */}
              <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-on-surface font-bold leading-[1.25] md:leading-[1.15] tracking-tight">
                A leading Saudi brand in building materials and finishes
              </h1>

              {/* Supporting Lead Paragraph */}
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed max-w-2xl">
                We believe that the quality of choice depends on the depth of experience and we care about the smallest details. Integrated solutions to suit modern construction requirements, supported by a five-year immediate replacement guarantee.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-space-sm pt-2 w-full sm:w-auto">
                <Link
                  href="/cfm-calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-high text-on-surface font-body-md text-body-md font-semibold hover:bg-surface-bright transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                  <span>CFM Airflow Calculator</span>
                </Link>
                <Link
                  href="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-[0_0_28px_rgba(229,25,36,0.45)] hover:bg-inverse-primary transition-all group"
                >
                  <span>Explore more +</span>
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </div>

              {/* Quick trust anchors */}
              <div className="grid grid-cols-3 gap-3 sm:gap-space-md pt-space-md w-full max-w-xl">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-secondary">PROJECTS</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">100+ Completed</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-primary-container">WARRANTY</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">5-Year Guarantee</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-secondary">STANDARDS</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">ISO 9001 Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TRUST & DEPTH ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                We believe that the quality of choice depends on the depth of experience
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                Integrated solutions to suit modern construction requirements, supported by a five-year immediate replacement guarantee.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold">
                50,000+ Units Installed Annually
              </span>
            </div>
          </div>

          {/* Trust Badges & Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">military_tech</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">304 Stainless Steel</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  Corrosion and salt resistant alloy engineered for decades of endurance.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Direct Shipping</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  Central distribution hubs in Riyadh, Jeddah and Dammam for immediate delivery.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">SASO Compliance</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  Certified to Saudi SASO standards and international quality frameworks.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">approval</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Consultant Accreditation</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  Approved by leading engineering consulting firms across the Kingdom.
                </p>
              </div>
            </div>
          </div>

          {/* Core Component Showcase Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm pt-2">
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">grid_view</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">Luxury Floor Drains</span>
                <span className="font-label-metric text-label-metric text-tertiary">Magnetic anti-odor core</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">volume_off</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">Soundproof Pipes</span>
                <span className="font-label-metric text-label-metric text-tertiary">Triple-layer acoustic isolation</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">mode_fan</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">Ceiling Exhaust Fans</span>
                <span className="font-label-metric text-label-metric text-tertiary">Whisper quiet EC motors</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">filter_alt</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">Smart Water Filters</span>
                <span className="font-label-metric text-label-metric text-tertiary">5-stage micron purification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: WATER SYSTEMS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="water-systems">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  INTEGRATED SYSTEMS / WATER
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                Integrated water systems solutions and controls
              </h2>
              <p className="font-body-md text-body-md text-tertiary max-w-xl">
                Advanced water solutions for modern residential and commercial properties, engineered for hygienic performance, pressure stability and enduring corrosion resistance.
              </p>
            </div>

            {/* Categories Pill Bar */}
            <div className="flex max-w-full overflow-x-auto p-1 rounded-full bg-surface-container-high self-start md:self-auto gap-1">
              {['Water treatment', 'Smart pumping', 'Direct heating', 'Floor drains'].map((cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveWaterCategory(idx)}
                  className={`shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full font-body-sm text-body-sm transition-all cursor-pointer ${
                    activeWaterCategory === idx
                      ? 'bg-primary-container text-on-primary-container font-bold shadow-md'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Cards (Order matching English screenshot: Heater, Pump, Filter, Drain) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {/* Card 1: Heater */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/heater.webp"
                    alt="Built-in thermostatic mixer with twin heaters"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    DUAL HEATER
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    Built-in thermostatic mixer with twin heaters
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Precise thermal balance with dual-heater redundancy, digital temperature display, and instantaneous demand flow.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Instant heating
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Digital control
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/instant-water-heaters"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>Discover more</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 2: Pump */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/pump.webp"
                    alt="Smart continuous differential pressure booster"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-primary-container backdrop-blur-sm">
                    INVERTER VFD
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    Smart continuous differential pressure booster
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Inverter-driven variable speed pressure pump delivering constant hydraulic head with up to 50% energy savings.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Variable frequency
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Dry-run protection
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/smart-lifting-pumps"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>Discover more</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 3: Filter */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/filter.webp"
                    alt="Multi-stage central water purification and softening system"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    5-STAGE NANO
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    Multi-stage central water purification and softening system
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Ultra-filtration and water softening array protecting household appliances and piping infrastructure from scale.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Digital manometer
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Quick cartridge
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/multi-stage-filtration"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>Discover more</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 4: Drain */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/drain.webp"
                    alt="Linear floor drain made of 304 stainless steel"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    SS 304 GRADE
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    Linear floor drain made of 304 stainless steel
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Magnetic mechanical anti-odor core, seamless brushed finish with high discharge rates up to 60 L/min.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Chemical resistance
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      Easy cleanout
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/floor-drain-304"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>Discover more</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: INTERNAL VENTILATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Visual Cutaway Diagram (6 Cols) on Left in LTR */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-low p-2 shadow-2xl">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <LazyImage src="/assets/ventilation.webp"
                    alt="Cutaway architectural 3D view of luxury villa ceiling with HEX ventilation inline ducts"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-on-surface font-bold backdrop-blur-sm">
                      Ventilation & Air Recovery Systems
                    </span>
                    <span className="font-label-metric text-label-metric px-2.5 py-0.5 rounded bg-secondary/80 text-on-secondary backdrop-blur-sm">
                      Enhanced Health & Comfort Protection
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 left-3 bg-surface-container-lowest/85 backdrop-blur-md p-2 rounded flex items-center justify-between text-on-surface">
                    <span className="font-body-sm text-body-sm font-semibold">
                      Concealed within false ceilings with minimal profile
                    </span>
                    <span className="font-label-technical text-label-technical text-primary font-bold">HEX INLINE</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">Continuous Airflow</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-secondary">99.2%</span>
                  </div>
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">Power Rating</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-on-surface">38W</span>
                  </div>
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">Vibration Level</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-primary">0.02 mm/s</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column: Detail copy (6 Cols) on Right in LTR */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                <span className="material-symbols-outlined text-base">air</span>
                <span>ENGINEERED ACOUSTIC PERFORMANCE / FALSE CEILING INTEGRATION</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                Advanced internal ventilation systems
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                HEX inline duct fans and recovery systems deliver superior performance with exceptional silence. Engineered for seamless integration into false ceilings with minimal energy consumption and maximum air displacement.
              </p>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                We realize how vital it is for these systems to operate at peak efficiency to secure cost-effective operation while maintaining the lowest possible sound levels.
              </p>

              {/* Spec Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2">
                <div className="p-space-sm rounded-lg bg-surface-container-low border border-surface-container-high flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-2xl">speed</span>
                  </div>
                  <div>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">EC MOTOR</span>
                    <p className="font-body-sm text-body-sm text-tertiary">Continuous variable speed</p>
                  </div>
                </div>

                <div className="p-space-sm rounded-lg bg-surface-container-low border border-surface-container-high flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-2xl">volume_down</span>
                  </div>
                  <div>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">18-22 dB</span>
                    <p className="font-body-sm text-body-sm text-tertiary">Super quiet operation</p>
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  LOW SOUND LEVEL
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  HIGH STATIC PRESSURE
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  ENERGY EFFICIENT MOTOR
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  EASY MAINTENANCE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: KITCHEN HOODS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  SMART VENTILATION / HIGH EXTRACTION
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-1">
                Professional kitchen extractor hoods (HEX HOOD)
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                Engineered for high-heat and grease environments with smart touch controls, gesture sensors, and commercial-grade baffle filters.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-surface-container text-tertiary">
                Commercial & residential grade
              </span>
            </div>
          </div>

          {/* 3 Hood Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {/* Hood 1 */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-compact.webp"
                    alt="KH6020S Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    COMPACT BUILT-IN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      SLIM LINE
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH6020S</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    HEX HOOD Slim Touch Line Series
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Flush cabinet integration with whisper-quiet airflow, multi-layer aluminum mesh filter, and dual extraction speeds.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>Air extraction:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">650 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Sound level:</span>
                      <span className="font-label-technical text-label-technical text-secondary font-semibold">&lt; 42 dB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Control type:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">Digital Touch / Remote</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-compact"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>View technical specifications</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Hood 2 */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-tshape.webp"
                    alt="Island COMBO Full Steel Design"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    T-SHAPE DESIGN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-secondary font-bold">
                      ISLAND / WALL
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9074T</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    Island COMBO Full Steel Design
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Brushed titanium stainless steel with heavy-duty dishwasher-safe baffle filters and high-intensity dual LED lighting.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>Air extraction:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,000 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Filter material:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">Commercial Stainless Baffle</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Lighting:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">Dual LED Matrix Bar</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-tshape"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>View technical specifications</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Hood 3 */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-premium.webp"
                    alt="High-Performance KH9035L Model"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    STAINLESS STEEL 304
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      FLAGSHIP MODEL
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9035L</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    High-Performance KH9035L Model
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Black tempered glass touch fascia with dual-turbine high-pressure blower and intelligent infrared gesture recognition.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>Air extraction:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,200 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Sound level:</span>
                      <span className="font-label-technical text-label-technical text-secondary font-semibold">&lt; 48 dB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Control interface:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">Touchless Wave Gestures</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-premium"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>View technical specifications</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ROOF FANS & TECHNICAL TABLE ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="space-y-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-secondary text-on-secondary font-bold">
                HEAVY DUTY
              </span>
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-primary-container text-on-primary-container font-bold">
                INDUSTRIAL VENTILATION
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
              Industrial and commercial roof fans (ROOF FANS)
            </h2>
            <p className="font-body-md text-body-md text-tertiary max-w-3xl">
              Engineered for heavy-duty commercial and industrial rooftop ventilation, resistant to extreme temperatures, sand and corrosion.
            </p>
          </div>

          {/* Roof Fan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {/* Tornado */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    VERTICAL DISCHARGE
                  </span>
                  <span className="font-label-metric text-label-metric text-primary-container font-bold">
                    HEAVY INDUSTRIAL
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX TORNADO-1200</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  High-velocity vertical discharge rooftop exhaust fan engineered to eject smoke, grease and high-heat air safely away from roofs.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">Capacity: 2,800 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">Pressure: 450 Pa</span>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-tornado.webp"
                  alt="HEX TORNADO-1200"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>

            {/* Raptor */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    CENTRIFUGAL ROOF COWL
                  </span>
                  <span className="font-label-metric text-label-metric text-secondary font-bold">
                    COMMERCIAL RATED
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX RAPTOR 1300</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  Aerodynamic spun aluminum centrifugal roof cowl fan for commercial kitchens, restaurants and facilities with high static loads.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">Capacity: 1,850 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">Pressure: 380 Pa</span>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-raptor.webp"
                  alt="HEX RAPTOR 1300"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>

          {/* Technical Comparison Table */}
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg border border-surface-container-high">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-surface-container-high text-tertiary font-label-technical text-label-technical">
                    <th className="p-4 font-bold">Model</th>
                    <th className="p-4 font-bold">Motor Type / Power</th>
                    <th className="p-4 font-bold">Airflow (CFM / m³/h)</th>
                    <th className="p-4 font-bold">Static Pressure (Pa)</th>
                    <th className="p-4 font-bold">Sound Level (dB(A))</th>
                    <th className="p-4 font-bold">Warranty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high">
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX TORNADO-1200</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 1.1 kW</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">2,800 / 4,750</td>
                    <td className="p-4 font-label-technical text-tertiary">450 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">58 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 Years Immediate</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 1300</td>
                    <td className="p-4 font-label-technical text-tertiary">AC Induction / 750W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">1,850 / 3,140</td>
                    <td className="p-4 font-label-technical text-tertiary">380 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">52 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 Years Immediate</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 900</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 450W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">920 / 1,560</td>
                    <td className="p-4 font-label-technical text-tertiary">310 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">46 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 Years Immediate</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: CFM CALCULATOR ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="cfm-calculator">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="relative bg-surface-container-low rounded-xl p-space-md md:p-space-xl shadow-[0_0_36px_rgba(229,25,36,0.12)] overflow-hidden">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-primary-container to-transparent"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              {/* Column: Live Result Display Box (5 Cols) on Left in English */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="bg-surface-container p-space-md rounded-xl space-y-space-md shadow-inner text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-label-technical text-label-technical text-tertiary">CALCULATION OUTPUT</span>
                    <span className="w-3 h-3 rounded-full bg-secondary animate-pulse"></span>
                  </div>

                  <div className="bg-surface-container-lowest p-space-md rounded-lg space-y-1">
                    <span className="font-body-sm text-body-sm text-tertiary block">Recommended Airflow Capacity:</span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display-hero text-[44px] sm:text-display-hero text-secondary font-bold font-label-technical leading-none">
                        {calculatedCFM.toLocaleString()}
                      </span>
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">CFM</span>
                    </div>
                    <span className="font-label-metric text-label-metric text-tertiary block pt-1">
                      Calculated Net Volume: <span className="font-bold">{volumeM3.toFixed(1)}</span> m³ (cubic meters)
                    </span>
                  </div>

                  <div className="space-y-space-xs">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      <span>Suggested HEX Model for this Capacity:</span>
                    </span>
                    <div className="p-space-sm rounded bg-surface-container-high flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex flex-col">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {suggestedModel}
                        </span>
                        <span className="font-label-metric text-label-metric text-secondary">
                          {suggestedModelSub}
                        </span>
                      </div>
                      <Link
                        href="/contact"
                        className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all whitespace-nowrap"
                      >
                        Order / Quote
                      </Link>
                    </div>
                  </div>

                  <p className="font-label-metric text-label-metric text-tertiary">
                    * Results are estimated in accordance with ASHRAE guidelines and SBC 501. Review with a professional engineer.
                  </p>
                </div>
              </div>

              {/* Column: Form input side (7 Cols) on Right in English */}
              <div className="lg:col-span-7 space-y-space-md order-1 lg:order-2">
                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-technical text-label-technical">
                    <span className="material-symbols-outlined text-base">functions</span>
                    <span>CALCULATION ENGINE // CFM PRO</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                    Recommended airflow calculator (CFM Calculator)
                  </h2>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    Select room dimensions and ventilation intensity to determine the required extraction capacity compliant with SBC 501 standards.
                  </p>
                </div>

                <div className="space-y-space-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                    {/* Length */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Length (meters)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmLength}
                          onChange={(e) => setCfmLength(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute right-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Width */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Width (meters)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmWidth}
                          onChange={(e) => setCfmWidth(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute right-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Height */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Height (meters)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="15"
                          value={cfmHeight}
                          onChange={(e) => setCfmHeight(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute right-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>
                  </div>

                  {/* Air exchange selector */}
                  <div className="flex flex-col gap-1 pt-1">
                    <label className="font-body-sm text-body-sm text-tertiary">
                      Application Type & Air Changes per Hour (ACH)
                    </label>
                    <select
                      value={cfmUsage}
                      onChange={(e) => setCfmUsage(parseInt(e.target.value))}
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    >
                      <option value={18}>Residential / Commercial Kitchen (18-20 ACH)</option>
                      <option value={12}>Bathrooms & Restrooms (12-15 ACH)</option>
                      <option value={8}>Offices & Reception Halls (8-10 ACH)</option>
                      <option value={10}>Warehouses & Light Workshops (10-12 ACH)</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/cfm-calculator"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-[0_0_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-lg">calculate</span>
                      <span>Open Full CFM Calculator</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: WARRANTY & CONSULTATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl" id="quote">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          {/* Prominent 5-Year Immediate Replacement Badge Container */}
          <div className="relative bg-gradient-to-r from-surface-container via-surface-container-low to-surface-container p-space-md sm:p-space-lg md:p-space-xl rounded-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-lg overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-space-lg text-center md:text-left">
              {/* Big Golden Seal */}
              <div className="w-24 h-24 rounded-2xl bg-secondary/20 flex flex-col items-center justify-center text-secondary shadow-[0_0_30px_rgba(255,185,85,0.25)] shrink-0">
                <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                <span className="font-label-metric text-label-metric font-bold mt-1">5 YEARS</span>
              </div>
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                  <span>HEX EXCLUSIVE GOLD GUARANTEE</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                  Immediate replacement for 5 years without waiting for maintenance
                </h2>
                <p className="font-body-md text-body-md text-tertiary max-w-2xl leading-relaxed">
                  At Hex, we believe in the manufacturing quality of HEX products, and provide immediate replacement from the showroom for defective ventilation systems without waiting for maintenance, based on the warranty terms.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="tel:+966138000000"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary text-on-secondary font-body-md text-body-md font-bold shadow-lg hover:bg-secondary-fixed-dim transition-all"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>Engineer Hotline ↗</span>
              </a>
            </div>
          </div>

          {/* Engineer Consultation Booking Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-5 space-y-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                Book an Engineering Consultation for your project
              </h3>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                Contact our technical sales team for custom project calculations, submittals, CAD drawings, and volume pricing within 24 hours.
              </p>
              <div className="space-y-space-sm pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">Direct Toll-Free Line</span>
                    <span className="font-label-technical text-label-technical text-on-surface font-bold" dir="ltr">
                      +966 13 800 0000
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">Engineering Support Hours</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">
                      Sunday - Thursday: 8:00 AM - 6:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form Box */}
            <div className="lg:col-span-7 bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow-xl">
              {consultSubmitted ? (
                <div className="p-space-md rounded-lg bg-surface-container text-secondary text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl text-primary-container">check_circle</span>
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    Request Received Successfully
                  </h4>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    A qualified HEX project engineer will contact you within 24 hours with custom specifications and quotation.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConsultSubmitting(true);
                    setTimeout(() => {
                      setConsultSubmitting(false);
                      setConsultSubmitted(true);
                    }, 500);
                  }}
                  className="space-y-space-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Engineer / Company Name</label>
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="+966 5x xxx xxxx"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Project Location / City</label>
                      <input
                        required
                        type="text"
                        placeholder="Riyadh, Jeddah, NEOM..."
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">Project Type</label>
                      <select className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container">
                        <option>Private Luxury Villa</option>
                        <option>Commercial Complex / Restaurant</option>
                        <option>Hospitality / Mega Residential</option>
                        <option>Industrial Warehouse / Facility</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary">Project Requirements & Specifications</label>
                    <textarea
                      rows={3}
                      placeholder="Specify required systems: Kitchen hoods, roof fans, water filters, floor drains..."
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={consultSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 active:scale-95"
                    >
                      {consultSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-white" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <span>Send Request and Schedule Visit</span>
                      )}
                    </button>
                    <span className="font-label-metric text-label-metric text-tertiary">
                      Fast Engineering Turnaround
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
