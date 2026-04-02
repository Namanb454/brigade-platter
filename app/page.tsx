'use client';

import React, { useState, useEffect } from "react";
import Image from "next/image";

/* ─── SVG Icon Helpers ───────────────────────────────────────── */
const ChevronDown = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
);
const ArrowRight = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
);
const MapPin = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
const Heart = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
);
const HomeIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
);
const Shield = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);
const RotateCcw = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4v6h6" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" /></svg>
);
const Clock = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);
const Layers = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
);
const Hexagon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
);
const Check = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
);
const Stars = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 1.912 5.885h6.19l-5.007 3.638 1.912 5.885L12 14.77l-5.007 3.638 1.912-5.885-5.007-3.638h6.19z" /></svg>
);

/* ─── Data ─────────────────────────────────────────────────── */
const properties = [
  { id: 1, name: "Silverwood Manor", price: "$3,095", address: "6311 Elgin St. Celina, Delaware 10299", beds: 3, baths: 2, area: "5x7 m²", image: "/property_1_1775109909938.png" },
  { id: 2, name: "Palmstone Residences", price: "$2,500", address: "1001 Thornridge Cir. Shiloh, Hawaii 81063", beds: 4, baths: 2, area: "6x7.5 m²", image: "/property_2_1775109924994.png" },
  { id: 3, name: "Cedar Grove Estate", price: "$3,550", address: "1901 Thornridge Cir. Shiloh, Hawaii 81063", beds: 6, baths: 3, area: "8x12 m²", image: "/property_3_1775110166624.png" },
  { id: 4, name: "Hillside Haven", price: "$1,400", address: "3517 W. Gray St. Utica, Pennsylvania 57867", beds: 4, baths: 2, area: "6x8 m²", image: "/property_4_1775110181158.png" },
  { id: 5, name: "The Oakridge Villa", price: "$2,500", address: "243 Curlew Road, Palm Harbor, TX", beds: 2, baths: 1, area: "5x7.5 m²", image: "/property_5_1775110198925.png" },
  { id: 6, name: "Bluebell Heights", price: "$1,500", address: "3517 W. Gray St. Utica, Pennsylvania 57867", beds: 3, baths: 1, area: "5x7 m²", image: "/property_6_1775110214706.png" },
];

const cities = [
  { name: "Stockholm", count: "1.2k", image: "/property_1_1775109909938.png" },
  { name: "New York", count: "2.5k", image: "/property_2_1775109924994.png" },
  { name: "London", count: "3.1k", image: "/property_3_1775110166624.png" },
  { name: "Paris", count: "1.8k", image: "/property_4_1775110181158.png" },
  { name: "Tokyo", count: "4.2k", image: "/property_5_1775110198925.png" },
];

const stats = [
  { value: "46,000+", label: "Properties Listed" },
  { value: "1,250+", label: "Companies Trust Us" },
  { value: "12,000+", label: "Happy Customers" },
  { value: "98%", label: "Satisfaction Rate" },
];

const trustFeatures = [
  { title: "RERA Registered & Compliant", desc: "Every Brigade residential project in Bangalore is RERA approved — complete legal transparency, accountability, and buyer protection under Karnataka RERA.", icon: "Shield" },
  { title: "275+ Projects Delivered", desc: "Over 80 million sq.ft. built across South India. Brigade is publicly listed on NSE & BSE with a proven track record of quality construction.", icon: "RotateCcw" },
  { title: "On-Time Delivery Promise", desc: "Brigade Group is known across Bengaluru for timely project delivery — a crucial factor for homebuyers seeking possession-ready apartments and villas in Bangalore.", icon: "Clock", highlight: true },
  { title: "Prime Bangalore Locations", desc: "Brigade properties in Whitefield, Hebbal, Sarjapur Road, Devanahalli, Kanakapura Road, Tumkur Road — Bengaluru's most sought-after residential corridors.", icon: "MapPin" },
  { title: "Integrated Township Living", desc: "Brigade townships include schools, retail, hospitals, parks, clubhouses, swimming pools, and modern amenities — a self-sufficient lifestyle ecosystem.", icon: "Layers" },
  { title: "Sustainable & Green Certified", desc: "Brigade Citrine is India's first Net Zero apartment. Brigade leads Bangalore's green real estate movement with energy-efficient, carbon-neutral homes.", icon: "Hexagon" },
];

const bengaluruFeatures = [
  { num: "01", title: "India's #1 IT & Startup Capital", desc: "Home to a large share of India's tech workforce. IT corridors like Whitefield, Sarjapur Road, and Manyata Tech Park drive strong and consistent housing demand for Brigade apartments across Bengaluru." },
  { num: "02", title: "Metro & Infrastructure Boom", desc: "Namma Metro Phase 2, Peripheral Ring Road, Satellite Town Ring Road, and new airport terminal are transforming connectivity. Brigade projects near upcoming metro stations benefit from improved access and growing demand." },
  { num: "03", title: "Strong Property Market Growth", desc: "Bengaluru's residential real estate market has shown consistent upward momentum across key micro-markets. North and East Bangalore are among the most sought-after corridors where Brigade has major ongoing projects." },
  { num: "04", title: "High Rental Demand from IT Professionals", desc: "Bangalore enjoys strong rental demand driven by its massive working professional population. Brigade apartments in Whitefield, Hebbal, and Sarjapur Road are especially popular among IT employees seeking quality homes." },
  { num: "05", title: "500+ GCCs & MNC Expansion", desc: "Google, Amazon, Microsoft, Flipkart — all expanding in Bengaluru. Growing commercial activity near residential hubs means sustained housing demand, which benefits homebuyers in well-connected Brigade projects." },
  { num: "06", title: "Best Quality of Life & Climate", desc: "Year-round pleasant climate, world-class schools, hospitals, malls, green spaces — India's most liveable city. Brigade Group's township-style communities take this lifestyle even further with 50+ on-campus amenities." },
];

const bengaluruStats = [
  { value: "500+", label: "GCCS IN BANGALORE" },
  { value: "40%+", label: "INDIA'S TECH WORKFORCE" },
  { value: "30+", label: "ACTIVE BRIGADE PROJECTS" },
  { value: "₹30L-5Cr", label: "BRIGADE PRICE RANGE", serif: true },
];

const steps = [
  { num: "01", title: "Search Property", desc: "Browse thousands of listings filtered by location, type, and budget to find your perfect match." },
  { num: "02", title: "Schedule a Visit", desc: "Book an in-person or virtual tour at your convenience with our verified agents." },
  { num: "03", title: "Close the Deal", desc: "Our legal and financial experts guide you through a smooth, transparent closing process." },
];

const testimonials = [
  { name: "Sarah Mitchell", role: "Home Buyer", text: "Realnest made finding our dream home effortless. The search tools are intuitive and the agents were incredibly responsive.", rating: 5 },
  { name: "James Carter", role: "Property Investor", text: "I've closed three deals through Realnest this year alone. The market insights and listing quality are unmatched.", rating: 5 },
  { name: "Priya Sharma", role: "First-Time Renter", text: "As a first-time renter, I was nervous. The team walked me through every step and helped me find a place I truly love.", rating: 5 },
];

const launchesAndEvents = [
  {
    subtitle: "A New Chapter",
    count: "04 / 11",
    headline: "Better is where our tomorrow gets built today.",
    tagline: "Believe in Better.",
    image: "https://d1di04ifehjy6m.cloudfront.net/media/filer_public/91/22/9122c221-4b7f-48e2-925b-990cb921bdb5/home_new-launch_2048x1046-01.webp",
    categories: ["HOMES", "OFFICES", "MALLS", "HOTELS", "TOWNSHIPS", "CLUBS", "SCHOOLS", "HOSPITALS", "URBANTECH", "CULTURAL CENTRES"]
  },
  {
    subtitle: "Urban Evolution",
    count: "05 / 11",
    headline: "Designing spaces that redefine city living in Bengaluru.",
    tagline: "The Future of Urbanism.",
    image: "/property_3_1775110166624.png",
    categories: ["RESIDENTIAL", "COMMERCIAL", "RETAIL", "SPORTS", "COMMUNITY"]
  },
  {
    subtitle: "Sustainable Legacy",
    count: "06 / 11",
    headline: "Building echo-friendly communities for a greener future.",
    tagline: "Echo-Luxury Living.",
    image: "/property_1_1775109909938.png",
    categories: ["GREEN HOMES", "NET ZERO", "PARKS", "SOLAR POWER"]
  },
  {
    subtitle: "Global Standards",
    count: "07 / 11",
    headline: "World-class architecture meets local craftsmanship.",
    tagline: "International Quality.",
    image: "/property_2_1775109924994.png",
    categories: ["LUXURY", "HOSPITALITY", "GLOBAL DESIGN"]
  }
];

const galleryItems = [
  { title: "Signature Infinity Pool", subtitle: "Brigade Citrine", image: "/property_1_1775109909938.png", spans: "md:col-span-2 md:row-span-2" },
  { title: "Mountain Peak Retreat", subtitle: "Villas", image: "/property_6_1775110214706.png", spans: "md:col-span-1 md:row-span-1" },
  { title: "Starry Night Canopy", subtitle: "Skydwelling", image: "/property_2_1775109924994.png", spans: "md:col-span-1 md:row-span-1" },
  { title: "Waterfall Courtyard", subtitle: "The Grand Orchard", image: "/property_3_1775110166624.png", spans: "md:col-span-1 md:row-span-1" },
  { title: "Morning Dew Zen", subtitle: "Green Terraces", image: "/property_4_1775110181158.png", spans: "md:col-span-1 md:row-span-1" },
];

/* ─── Component ────────────────────────────────────────────── */
export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev: number) => (prev + 1) % launchesAndEvents.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentItem = launchesAndEvents[currentIndex];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-secondary">

      {/* ─── NAVBAR ─── */}
      <nav id="navbar" className="fixed top-0 z-50 w-full border-b border-white/10 bg-transparent transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/20">
              <HomeIcon className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">Realnest</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {["Home", "Listing", "Property", "Pages"].map((label) => (
              <button key={label} className="flex items-center gap-1 text-[13px] font-semibold text-white/80 transition-colors hover:text-primary">
                {label}
                {label !== "Home" && <ChevronDown />}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden text-[13px] font-semibold text-white/80 transition-colors hover:text-primary lg:block">
              Login / Sign&nbsp;Up
            </button>
            <button className="rounded-full bg-primary px-6 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-primary/10 transition-all hover:bg-primary-dark hover:shadow-xl active:scale-95">
              Add Listing ✦
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 lg:hidden text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="18" x2="20" y2="18" /></svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section id="hero" className="relative w-full">
        <div className="mx-auto w-full">
          <div className="relative overflow-hidden rounded-b-[4rem]">
            <div className="relative h-[550px] w-full md:h-[800px]">
              <Image src="/hero_villa_1775109891417.png" alt="Luxury modern villa with pool" fill className="object-cover" priority />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

              <div className="absolute top-1/2 left-8 z-10 -translate-y-1/2 md:left-16 pt-10">
                <span className="mb-4 inline-block rounded-full bg-primary/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                  #1 Real Estate Platform
                </span>
                <h1 className="max-w-lg text-4xl font-black leading-[1.05] tracking-tight text-white md:text-8xl font-serif">
                  Buy, Rent,<br /><span className="italic font-normal">& Sell</span> Property
                </h1>
                <p className="mt-5 max-w-sm text-[15px] font-medium leading-relaxed text-white/70">
                  Your leading real estate advocates, transforming houses into dreams across 45,000+ apartments & homes.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button className="group flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-xl shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-2xl active:scale-95">
                    Explore All Property
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button className="flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20">
                    Watch Tour ▶
                  </button>
                </div>
              </div>
            </div>

            {/* "Book a Site Visit" Form (Image 1 Parity) */}
            <div className="mx-auto mt-8 w-full max-w-[420px] lg:absolute lg:right-12 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:z-20">
              <div className="rounded-[2.5rem] border border-secondary/5 bg-white p-8 shadow-2xl shadow-secondary/10 md:p-10">
                <h2 className="text-3xl font-bold tracking-tight text-[#1F1D1B] md:text-4xl font-serif">
                  Book your <span className="italic font-normal">Site Visit</span>
                </h2>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#A0A0A0]">
                  PICK A DATE. WE HANDLE THE REST.
                </p>

                <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#A0A0A0]">FULL NAME</label>
                    <input type="text" placeholder="Your name" className="w-full rounded-2xl border border-secondary/10 bg-[#F8F8F8] px-5 py-4 text-sm font-medium text-secondary outline-none transition-all focus:border-primary/50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#A0A0A0]">MOBILE NUMBER</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full rounded-2xl border border-secondary/10 bg-[#F8F8F8] px-5 py-4 text-sm font-medium text-secondary outline-none transition-all focus:border-primary/50 focus:bg-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#A0A0A0]">WHICH PROJECT?</label>
                      <select className="w-full rounded-2xl border border-secondary/10 bg-[#F8F8F8] px-3 py-4 text-[13px] font-medium text-secondary outline-none transition-all focus:border-primary/50 focus:bg-white appearance-none">
                        <option>Select project</option>
                        <option>Silverwood Manor</option>
                        <option>The Grand Orchard</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#A0A0A0]">PREFERRED DATE</label>
                      <input type="date" className="w-full rounded-2xl border border-secondary/10 bg-[#F8F8F8] px-3 py-4 text-[13px] font-medium text-secondary outline-none transition-all focus:border-primary/50 focus:bg-white" />
                    </div>
                  </div>
                  <div className="pt-2">
                    <button className="w-full rounded-2xl bg-[#FFA829] py-5 text-sm font-black text-white shadow-xl shadow-[#FFA829]/20 transition-all hover:bg-[#E89924] hover:shadow-2xl active:scale-[0.98]">
                      Book Site Visit →
                    </button>
                    <div className="mt-5 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">
                      <span>🛡️ FREE CAB PICKUP & DROP INCLUDED</span>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── POPULAR LISTINGS ─── */}
      <section id="popular-listings" className="bg-white py-24 md:py-12 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Our Properties</span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-secondary md:text-5xl font-serif leading-none">Popular <span className="italic font-normal">Listings</span></h2>
              <p className="mt-3 max-w-md text-sm font-medium text-secondary/45 leading-relaxed">Explore the latest and featured properties for sale, rent & mortgage</p>
            </div>
            <button className="group flex items-center gap-2 rounded-full border-2 border-secondary/8 bg-neutral/30 px-7 py-3 text-[13px] font-bold text-secondary transition-all hover:border-primary hover:text-primary">
              Explore All <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((prop) => (
              <div key={prop.id} className="group overflow-hidden rounded-2xl border border-neutral/60 bg-background p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-secondary/5">
                <div className="relative h-60 overflow-hidden rounded-xl">
                  <Image src={prop.image} alt={prop.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary shadow-sm backdrop-blur-sm">
                    {prop.id % 2 === 0 ? "For Rent" : "For Sale"}
                  </span>
                  <button className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-secondary/60 shadow-sm backdrop-blur-sm transition-all hover:bg-primary hover:text-white">
                    <Heart />
                  </button>
                </div>
                <div className="mt-4 px-2 pb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-secondary">{prop.price}</span>
                    <span className="text-[11px] font-medium text-secondary/35">/month</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-secondary transition-colors group-hover:text-primary font-serif">{prop.name}</h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-secondary/40">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="truncate text-[11px] font-medium">{prop.address}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-neutral/60 pt-4 text-[11px] font-bold text-secondary/50">
                    <span>🛏️ {prop.beds} Beds</span>
                    <span>🚿 {prop.baths} Baths</span>
                    <span>📐 {prop.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center gap-2.5">
            {[1, 2, 3].map((i) => (
              <button key={i} className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all ${i === 1 ? "bg-secondary text-white shadow-md" : "border border-neutral text-secondary/50 hover:border-primary hover:text-primary"}`}>
                {i}
              </button>
            ))}
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral text-secondary/50 hover:border-primary hover:text-primary transition-all">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ─── WHY TRUST BRIGADE ─── */}
      <section id="trust" className="bg-white px-6 py-24 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="h-[1px] w-8 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Why Choose Brigade</span>
              <div className="h-[1px] w-8 bg-primary" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-secondary md:text-5xl font-serif">
              Why Homebuyers <span className="italic font-normal text-primary">Trust</span> Brigade Group
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-secondary/45 leading-relaxed">
              When you buy a Brigade property in Bengaluru, you invest in a legacy of quality,
              timely delivery, and customer trust since 1986.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustFeatures.map((feature, idx) => {
              const Icon = { Shield, RotateCcw, Clock, MapPin, Layers, Hexagon }[feature.icon];
              return (
                <div key={idx} className={`group relative rounded-2xl border p-8 transition-all hover:shadow-xl hover:shadow-primary/5 ${feature.highlight ? 'border-primary/30 ring-1 ring-primary/10' : 'border-secondary/10'}`}>
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${feature.highlight ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-secondary">{feature.title}</h3>
                  <p className="text-[13px] font-medium leading-relaxed text-secondary/50">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── GUIDED SITE VISIT ─── */}
      <section id="site-visit" className="px-6 py-20 md:py-12 md:pt-24 bg-background">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[3rem] bg-secondary p-8 md:p-16">
            <div className="relative z-10 flex flex-col items-center gap-16 lg:flex-row lg:items-start lg:justify-between">
              {/* Left Column */}
              <div className="w-full lg:max-w-xl text-left">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-[1px] w-8 bg-primary" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Exclusive for Serious Buyers</span>
                </div>
                <h2 className="text-3xl font-black leading-tight text-white md:text-5xl font-serif">
                  Book a Free Guided <span className="italic font-normal">Site Visit</span> to Any Brigade Project
                </h2>
                <p className="mt-6 text-[15px] font-medium leading-relaxed text-white/50">
                  Schedule a complimentary, no-obligation site visit to any Brigade property in Bengaluru.
                  Our property consultants walk you through the project, neighbourhood, and amenities.
                </p>
                <div className="mt-10 space-y-4">
                  {[
                    "Free cab pickup & drop from your location",
                    "Visit multiple Brigade projects in a single trip",
                    "Best-price guarantee & exclusive pre-launch pricing",
                    "Home loan assistance with preferred bank partners",
                    "Zero brokerage — deal directly with Brigade Group"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      </div>
                      <span className="text-[13px] font-medium text-white/70">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (Form) */}
              <div className="w-full lg:max-w-md">
                <div className="rounded-3xl bg-white p-8 md:p-10">
                  <h3 className="mb-1 text-xl font-black text-secondary">Book Your Visit — It's Free</h3>
                  <p className="mb-6 text-sm font-medium text-secondary/40">Pick a date. We handle the rest. No charges, no obligation.</p>

                  <div className="mb-6 rounded-xl bg-primary/10 p-3 flex items-center gap-2">
                    <span className="text-sm">🏠</span>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-secondary">FREE Cab Pickup + Expert-Guided Tour Included</span>
                  </div>

                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Full Name</label>
                      <input type="text" placeholder="Your name" className="w-full rounded-xl border border-secondary/10 bg-neutral/30 px-4 py-3 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Mobile Number</label>
                      <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full rounded-xl border border-secondary/10 bg-neutral/30 px-4 py-3 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Which Project?</label>
                      <select className="w-full rounded-xl border border-secondary/10 bg-neutral/30 px-4 py-3 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white">
                        <option>Select project</option>
                        <option>Silverwood Manor</option>
                        <option>The Grand Orchard</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Preferred Date</label>
                      <input type="date" className="w-full rounded-xl border border-secondary/10 bg-neutral/30 px-4 py-3 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white text-secondary/40" />
                    </div>
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-bold text-white transition-all hover:bg-primary-dark">
                      Book Free Site Visit →
                    </button>
                  </form>
                  <p className="mt-4 text-center text-[10px] font-medium text-secondary/30 flex items-center justify-center gap-2">
                    <span>🛡️</span> No spam · Zero cost · Cancel anytime
                  </p>
                </div>
              </div>
            </div>
            {/* Background Accent */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
          </div>
        </div>
      </section>

      {/* ─── BENTO GALLERY ─── */}
      <section id="gallery" className="bg-white py-24 md:pt-12 md:pb-12">
        <div className="mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="h-[1px] w-8 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Inspiration</span>
              <div className="h-[1px] w-8 bg-primary" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-secondary md:text-5xl font-serif">
              The Art of <span className="italic font-normal text-primary">Brigade</span> Living
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-secondary/45 leading-relaxed">
              Every detail is designed for comfort, luxury, and functionality. Experience the signature lifestyle
              delivered by Brigade Group across Bengaluru's finest residences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 md:gap-3 h-auto md:h-[500px]">
            {galleryItems.map((item, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-2xl bg-neutral/10 ${item.spans}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-6 bottom-6 transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="inline-flex rounded-full bg-white/20 px-3 py-1 backdrop-blur-md mb-2">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/80">{item.subtitle}</span>
                  </div>
                  <h3 className="text-lg font-black text-white font-serif">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY BENGALURU ─── */}
      <section id="bengaluru" className="bg-white px-6 py-24 md:pt-12 md:pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="h-[1px] w-8 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Why Bengaluru</span>
              <div className="h-[1px] w-8 bg-primary" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-secondary md:text-5xl font-serif">
              Why Homebuyers <span className="italic font-normal text-primary">Prefer</span> Bengaluru Real Estate
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-secondary/45 leading-relaxed">
              Bangalore is India's fastest-growing property market. Here's why homebuyers
              and working professionals choose Brigade properties in Bengaluru.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {bengaluruFeatures.map((f, i) => (
              <div key={i} className="group relative rounded-3xl border border-secondary/5 bg-neutral/20 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-secondary/5">
                <span className="absolute right-6 top-6 text-6xl font-black text-secondary/5 transition-colors group-hover:text-primary/10">{f.num}</span>
                <h3 className="relative z-10 mb-4 pr-12 text-lg font-bold text-secondary leading-tight">{f.title}</h3>
                <p className="relative z-10 text-[13px] font-medium leading-relaxed text-secondary/50">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 overflow-hidden rounded-[2rem] bg-secondary p-8 md:p-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/10">
              {bengaluruStats.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center px-4">
                  <span className={`text-3xl font-black tracking-tight text-primary md:text-4xl ${s.serif ? 'font-serif' : ''}`}>{s.value}</span>
                  <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT THE BUILDER ─── */}
      <section id="about" className="bg-white px-6 py-24 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-16 lg:flex-row">
            {/* Left side: Legacy Card */}
            <div className="relative w-full lg:w-[45%]">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-secondary p-10 md:p-14">
                <span className="absolute -top-10 -left-6 text-[180px] font-black text-white/5 select-none leading-none">1986</span>
                <div className="relative z-10">
                  <div className="mb-20">
                    <div className="inline-flex rounded-xl bg-white px-6 py-4 shadow-xl">
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-black text-secondary">275+</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-secondary/40">Projects Completed</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-4xl font-black text-white font-serif">Brigade Group</h3>
                  <p className="mt-4 text-[15px] font-medium leading-relaxed text-white/45">
                    India's leading real estate developer — publicly listed on NSE & BSE — building
                    world-class residential, commercial, hospitality & education spaces across South India.
                  </p>
                </div>
                {/* Accent Decor */}
                <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-[60px]" />
              </div>
            </div>

            {/* Right side: Content */}
            <div className="w-full lg:w-[55%] lg:pl-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-[1px] w-8 bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">About the Builder</span>
              </div>
              <h2 className="text-4xl font-black leading-tight text-secondary md:text-5xl font-serif pr-4">
                Bengaluru's Most <span className="italic font-normal">Trusted</span> Real Estate Legacy
              </h2>
              <div className="mt-8 space-y-6">
                <p className="text-[15px] font-medium leading-relaxed text-secondary/60">
                  Founded in 1986, Brigade Group has spent nearly four decades shaping Bengaluru's skyline.
                  As a publicly listed company on NSE and BSE, it offers unmatched transparency,
                  accountability, and financial strength.
                </p>
                <p className="text-[15px] font-medium leading-relaxed text-secondary/60">
                  With 275+ completed projects spanning apartments, villas, plots, commercial offices,
                  retail malls, hotels, and educational institutions — Brigade is one of India's most
                  diversified real estate brands.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                {[
                  "NSE & BSE Listed", "80M+ Sq.Ft. Built", "Award-Winning",
                  "Green & Sustainable", "Since 1986"
                ].map((tag, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-full border border-secondary/5 bg-neutral/30 px-5 py-2.5 text-[11px] font-bold text-secondary/70">
                    <Check className="h-3.5 w-3.5 text-primary" />
                    {tag}
                  </div>
                ))}
              </div>

              <div className="mt-12 flex items-center gap-6">
                <button className="rounded-full bg-secondary px-8 py-4 text-sm font-bold text-white shadow-xl shadow-secondary/10 transition-all hover:bg-black hover:shadow-2xl active:scale-95">
                  Explore Full Legacy →
                </button>
                <button className="text-sm font-bold text-secondary underline underline-offset-8 decoration-primary/40 transition-colors hover:text-primary">
                  Download Corporate Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOMEBUYER'S GUIDE ─── */}
      <section id="guide" className="px-6 py-24 md:pt-12 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="h-[1px] w-8 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Don't Miss Out</span>
              <div className="h-[1px] w-8 bg-primary" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-secondary md:text-5xl font-serif">
              Get Your Free <span className="italic font-normal">Brigade</span> Homebuyer's Guide
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-secondary/45 leading-relaxed">
              Curated guide comparing all Brigade projects — pricing, locations, floor plans,
              and exclusive pre-launch offers delivered straight to your WhatsApp.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="rounded-[2.5rem] border border-secondary/5 bg-white p-8 shadow-2xl shadow-secondary/5 md:p-12">
              <div className="mb-8 rounded-xl bg-primary/10 p-4 border border-primary/20 flex items-center justify-center gap-3">
                <span className="text-xl">📩</span>
                <span className="text-[11px] font-black uppercase tracking-wider text-secondary">FREE: Brigade Homebuyer's Guide + WhatsApp Updates</span>
              </div>

              <form className="grid gap-6 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Full Name</label>
                  <input type="text" placeholder="Your name" className="w-full rounded-2xl border border-secondary/10 bg-neutral/20 px-5 py-4 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white" />
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">WhatsApp Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full rounded-2xl border border-secondary/10 bg-neutral/20 px-5 py-4 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white" />
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Email Address</label>
                  <input type="email" placeholder="your@email.com" className="w-full rounded-2xl border border-secondary/10 bg-neutral/20 px-5 py-4 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white" />
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Interested In</label>
                  <select className="w-full rounded-2xl border border-secondary/10 bg-neutral/20 px-5 py-4 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white appearance-none">
                    <option>Select budget</option>
                    <option>₹50L - ₹1Cr</option>
                    <option>₹1Cr - ₹2.5Cr</option>
                    <option>₹2.5Cr+</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-secondary/50">Preferred Location</label>
                  <select className="w-full rounded-2xl border border-secondary/10 bg-neutral/20 px-5 py-4 text-sm font-medium outline-none transition-all focus:border-primary/50 focus:bg-white appearance-none">
                    <option>Select area in Bangalore</option>
                    <option>Whitefield</option>
                    <option>Sarjapur Road</option>
                    <option>Hebbal</option>
                    <option>Devanahalli</option>
                  </select>
                </div>
                <div className="sm:col-span-2 mt-2">
                  <button className="w-full rounded-2xl bg-secondary py-5 text-sm font-black text-white shadow-xl shadow-secondary/20 transition-all hover:bg-black hover:shadow-2xl active:scale-[0.98]">
                    Send Me the Free Guide →
                  </button>
                </div>
              </form>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-neutral/60 pt-8">
                {[
                  { label: "100% Free", icon: "Check" },
                  { label: "No Spam", icon: "Check" },
                  { label: "Instant WhatsApp", icon: "Check" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-[11px] font-bold text-secondary/50">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="footer" className="bg-secondary pt-24 pb-10 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 border-b border-white/5 pb-16 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <a href="#" className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/20">
                  <HomeIcon className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-extrabold tracking-tight">Realnest</span>
              </a>
              <p className="mt-6 text-sm font-medium leading-relaxed text-white/30">
                We provide the best real estate services and ensure that our clients get their dream homes at affordable prices.
              </p>
              <div className="mt-8 flex gap-3">
                {["𝕏", "f", "in", "▶"].map((icon) => (
                  <button key={icon} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-white/40 transition-all hover:bg-primary hover:text-white hover:scale-105 active:scale-95">
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-white/60">Quick Links</h4>
              <ul className="mt-6 space-y-4">
                {["Home", "Listings", "Popular Areas", "Services", "About Us"].map((l) => (
                  <li key={l}><a href="#" className="text-sm font-medium text-white/30 transition-colors hover:text-primary">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-white/60">Support</h4>
              <ul className="mt-6 space-y-4">
                {["Help Center", "Privacy Policy", "Terms & Conditions", "Contact Support", "FAQ"].map((l) => (
                  <li key={l}><a href="#" className="text-sm font-medium text-white/30 transition-colors hover:text-primary">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-white/60">Newsletter</h4>
              <p className="mt-6 text-sm font-medium text-white/30 leading-relaxed">
                Stay updated with our latest listings and real estate insights.
              </p>
              <div className="mt-5 flex overflow-hidden rounded-full border border-white/8 bg-white/5 p-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 text-sm font-medium text-white outline-none placeholder:text-white/20"
                />
                <button className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-white transition-all hover:bg-primary-dark active:scale-95">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/15">
              © 2026 Realnest. All rights reserved.
            </p>
            <div className="flex gap-6 text-[11px] font-semibold text-white/20">
              <a href="#" className="transition-colors hover:text-primary">Privacy</a>
              <a href="#" className="transition-colors hover:text-primary">Terms</a>
              <a href="#" className="transition-colors hover:text-primary">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
