  import React, { useState, useEffect, useRef, useMemo } from 'react';
  import {
    motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useReducedMotion,
  } from 'framer-motion';
  import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Minus,
  Check,
  Copy,
  Sparkles,
  Menu,
  SlidersHorizontal,
  ExternalLink,
  AlertCircle,
  BookOpen,
  MessageSquare,
} from 'lucide-react';

const Instagram = ({ size = 16, className = '' }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/**
 * ============================================================================
 * 1. BRAND CONFIGURATION & CUSTOMIZATION (`src/config/brand.ts` equivalent)
 * ============================================================================
 * Edit the values below to update contact details, WhatsApp booking links,
 * Instagram URLs, and studio notes without touching any UI component code.
 */
const BRAND_CONFIG = {
  name: 'THE GLEAM NAILS',
  shortMonogram: 'TG',
  tagline: 'Artfully crafted nails. Unmistakably yours.',
  instagramHandle: '@thegleamnails_',
  instagramUrl: 'https://www.instagram.com/thegleamnails_/',
  // Replace with your real WhatsApp number in international format (no '+' or spaces), e.g., '15551234567'
  // Leave as '' if you prefer clients to use Instagram DM or Copy-to-Clipboard first.
  whatsappPhoneNumber: '',
  // Editable Contact & Studio Placeholders (never fabricated)
  contactEmailPlaceholder: '[studio-email@yourdomain.com — Edit in BRAND_CONFIG]',
  studioLocationPlaceholder: '[City / Private Studio Neighborhood — Edit in BRAND_CONFIG]',
  studioHoursPlaceholder: '[By Appointment Only — Edit Hours in BRAND_CONFIG]',
  bookingNotice:
    'Direct Concierge Mode: Submitting prepares your formatted inquiry to send directly via Instagram DM, WhatsApp, or Clipboard—no automated calendar hold is placed until confirmed by the artist.',
};

/**
 * ============================================================================
 * 2. STRUCTURED DATA: GALLERY (`src/data/gallery.ts` equivalent)
 * ============================================================================
 * Replace `imageUrl` with local paths (e.g. '/images/set-01.jpg') or high-res
 * URLs from your own portfolio. Verified high-resolution Unsplash photography
 * is used as curated editorial placeholders.
 */
export type GalleryCategory =
  | 'All'
  | 'Chrome & Metallic'
  | 'Minimal & Elegant'
  | 'French Tips'
  | '3D Nail Art'
  | 'Custom Sets'
  | 'Statement Nails';

export interface NailDesignItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  finish: string;
  medium: string;
  aspect: 'portrait' | 'square' | 'tall';
  imageUrl: string;
  alt: string;
  editorialNote: string;
}

const GALLERY_ITEMS: NailDesignItem[] = [
  {
    id: 'gleam-01',
    title: 'Oxblood Velvet & Liquid Mirror',
    category: 'Chrome & Metallic',
    finish: 'High-Gloss Mirror Chrome & Deep Burgundy',
    medium: 'Gel-X Almond Extensions',
    aspect: 'tall',
    imageUrl:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85',
    alt: 'Close-up editorial photograph of glossy deep burgundy and metallic-accented manicure in dramatic studio lighting',
    editorialNote:
      'Rich nocturnal burgundy layered beneath hand-burnished chrome accents for a reflective, editorial finish.',
  },
  {
    id: 'gleam-02',
    title: 'Rose Quartz Aura Veil',
    category: 'Minimal & Elegant',
    finish: 'Translucent Pearl Glaze',
    medium: 'Structured Hard Gel Overlay',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85',
    alt: 'Soft blush pink manicured nails with delicate luminous pearl finish against dark shadow',
    editorialNote:
      'Diffused blush pigment suspended in builder gel with a whisper-thin pearl topcoat.',
  },
  {
    id: 'gleam-03',
    title: 'Noir & Champagne Micro-French',
    category: 'French Tips',
    finish: 'Ultra-Fine Hand-Painted Tip',
    medium: 'Natural Nail Hard Gel',
    aspect: 'portrait',
    imageUrl:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Minimalist luxury manicure with refined French tip detailing in soft neutral and metallic tones',
    editorialNote:
      'Architectural negative space paired with razor-sharp micro-tips painted with a 5mm liner brush.',
  },
  {
    id: 'gleam-04',
    title: 'Molten Silver Dewdrops',
    category: '3D Nail Art',
    finish: 'Sculpted 3D Chrome Relief',
    medium: 'Poly Gel Sculpted Stiletto',
    aspect: 'tall',
    imageUrl:
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1200&q=85',
    alt: 'Artistic sculpted nail art featuring reflective metallic textures and dimensional detailing',
    editorialNote:
      'Hand-sculpted clear builder droplets isolated with matte velvet base and mirror silver chrome.',
  },
  {
    id: 'gleam-05',
    title: 'Atelier Press-On: Silk & Garnet',
    category: 'Custom Sets',
    finish: 'Reusable Custom-Sized Press-On Set',
    medium: 'Hand-Painted Soft Gel Tips',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=1200&q=85',
    alt: 'Luxury custom press-on nail set displayed with deep red and soft neutral tones',
    editorialNote:
      'Bespoke 10-piece custom-fitted press-on wardrobe crafted for multiple wears with salon-grade retention.',
  },
  {
    id: 'gleam-06',
    title: 'Crimson Glass Editorial',
    category: 'Statement Nails',
    finish: 'Deep Lacquer & High-Refraction Topcoat',
    medium: 'Acrylic Sculpted Coffin',
    aspect: 'portrait',
    imageUrl:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=85',
    alt: 'High-fashion editorial nail portrait with rich crimson gloss finish and dramatic shadows',
    editorialNote:
      'Unapologetic evening glamour engineered with precision apex architecture and glass-like clarity.',
  },
  {
    id: 'gleam-07',
    title: 'Bare Silk & Cuticle Precision',
    category: 'Minimal & Elegant',
    finish: 'Sheer Ivory Nude Gloss',
    medium: 'Russian-Style Cuticle Care & Hard Gel',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=1200&q=85',
    alt: 'Clean, refined neutral manicure showcasing meticulous cuticle work and natural shine',
    editorialNote:
      'Quiet luxury defined by immaculate prep, balanced structure, and a custom-blended sheer ivory tone.',
  },
  {
    id: 'gleam-08',
    title: 'Gilded Crescent French',
    category: 'French Tips',
    finish: 'Brushed Metallic & Sheer Blush',
    medium: 'Gel-X Medium Oval',
    aspect: 'portrait',
    imageUrl:
      'https://images.unsplash.com/photo-1583255448430-17c5eda08e5c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Elegant oval nails with sheer blush base and delicate metallic crescent tips',
    editorialNote:
      'A contemporary reinterpretation of the classic French smile line with warm champagne-chrome edges.',
  },
  {
    id: 'gleam-09',
    title: 'Sculpted Pearl Corset',
    category: '3D Nail Art',
    finish: 'Raised Embossed Gel & Satin Sheen',
    medium: 'Custom Mixed-Media Nail Art',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85',
    alt: 'Textural 3D luxury beauty editorial detail in soft pearl and rose undertones',
    editorialNote:
      'Tactile three-dimensional linework inspired by couture draping and iridescent freshwater pearl.',
  },
  {
    id: 'gleam-10',
    title: 'Midnight Mercury Chrome',
    category: 'Chrome & Metallic',
    finish: 'Smoked Pewter Mirror',
    medium: 'Hard Gel Sculpted Extensions',
    aspect: 'portrait',
    imageUrl:
      'https://images.unsplash.com/photo-1599948128020-9a44505b0d1b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Dark metallic chrome manicure catching directional studio light',
    editorialNote:
      'Deep charcoal base infused with liquid-metal pigment that shifts from obsidian to silver under light.',
  },
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Chrome & Metallic',
  'Minimal & Elegant',
  'French Tips',
  '3D Nail Art',
  'Custom Sets',
  'Statement Nails',
];

/**
 * ============================================================================
 * 3. STRUCTURED DATA: SERVICES (`src/data/services.ts` equivalent)
 * ============================================================================
 * All prices and durations are explicitly marked as editable placeholders
 * so no unverified pricing or policy claims are fabricated.
 */
export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  pricePlaceholder: string;
  durationPlaceholder: string;
  highlights: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'gel-x',
    number: '01',
    name: 'Gel-X Extensions',
    subtitle: 'Featherlight Soft-Gel Architecture',
    description:
      'Full-cover soft gel extensions tailored to your natural nail bed for immediate length, refined curvature, and soak-off gentleness without heavy odor or dust.',
    pricePlaceholder: '[Starting Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[Est. Duration — e.g., 90–120 mins]',
    highlights: ['Custom shape & length', 'Includes meticulous cuticle prep', 'Ideal canvas for nail art'],
  },
  {
    id: 'hard-gel',
    number: '02',
    name: 'Hard Gel',
    subtitle: 'Structured Strength & Natural Elegance',
    description:
      'High-durability builder gel engineered to reinforce natural nails or sculpt resilient extensions with a crisp apex and glassy, non-porous finish.',
    pricePlaceholder: '[Starting Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[Est. Duration — e.g., 90–135 mins]',
    highlights: ['Structured overlay or sculpted length', 'Long-wear infill compatible', 'Superior chip resistance'],
  },
  {
    id: 'poly-gel',
    number: '03',
    name: 'Poly Gel',
    subtitle: 'Hybrid Control & Sculptural Balance',
    description:
      'Combining the lightweight feel of gel with the structural stability of acrylic for balanced, comfortable extensions crafted with precision.',
    pricePlaceholder: '[Starting Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[Est. Duration — e.g., 105–150 mins]',
    highlights: ['Flexible yet strong wear', 'Custom-tailored nail architecture', 'Smooth, refined profile'],
  },
  {
    id: 'acrylic-nails',
    number: '04',
    name: 'Acrylic Nails',
    subtitle: 'Classic High-Structure Sculpting',
    description:
      'Precision monomer-and-polymer sculpting for clients desiring crisp edges, dramatic silhouettes, and enduring structural integrity.',
    pricePlaceholder: '[Starting Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[Est. Duration — e.g., 105–150 mins]',
    highlights: ['Crisp coffin, almond & stiletto forms', 'High-impact durability', 'Custom pigmented or clear base'],
  },
  {
    id: 'custom-press-ons',
    number: '05',
    name: 'Custom Press-On Nails',
    subtitle: 'Reusable Couture Sets Made to Order',
    description:
      'Hand-painted, salon-grade press-on sets sized individually to your nails. Designed for effortless application, special occasions, and multiple re-wears.',
    pricePlaceholder: '[Starting Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[Turnaround — Edit Production Window]',
    highlights: ['Custom sizing kit or measurements', 'Reusable with proper care', 'Includes application prep kit'],
  },
  {
    id: 'nail-art-custom',
    number: '06',
    name: 'Nail Art & Custom Designs',
    subtitle: 'Bespoke Hand-Painted & Dimensional Artistry',
    description:
      'From mirror chrome, aura gradients, and micro-French lines to 3D sculptural relief—every set is composed as miniature wearable art.',
    pricePlaceholder: '[Tiered Add-On Price — Edit in SERVICES_DATA]',
    durationPlaceholder: '[+30–60 mins depending on complexity]',
    highlights: ['Hand-painted fine linework', 'Chrome, pearl & 3D textures', 'Bespoke moodboard consultation'],
  },
];

/**
 * ============================================================================
 * 4. STRUCTURED DATA: TESTIMONIALS (`src/data/testimonials.ts` equivalent)
 * ============================================================================
 * Clearly labeled development placeholders—zero fabricated reviews or names.
 */
interface TestimonialPlaceholder {
  id: string;
  label: string;
  quote: string;
  clientAttribution: string;
  serviceTag: string;
}

const TESTIMONIALS_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'review-slot-01',
    label: 'Sample Client Review Placeholder 01',
    quote:
      '“[Replace with verified client feedback highlighting attention to cuticle detail, shape symmetry, and how long the set lasted.]”',
    clientAttribution: '[Client Initials / Handle — Replace with Real Review]',
    serviceTag: 'Gel-X & Chrome Artistry',
  },
  {
    id: 'review-slot-02',
    label: 'Sample Client Review Placeholder 02',
    quote:
      '“[Replace with genuine client note about custom press-on fit, packaging presentation, or bespoke design consultation.]”',
    clientAttribution: '[Client Initials / Handle — Replace with Real Review]',
    serviceTag: 'Custom Handmade Press-On Set',
  },
  {
    id: 'review-slot-03',
    label: 'Sample Client Review Placeholder 03',
    quote:
      '“[Replace with authentic client testimonial regarding studio atmosphere, cleanliness, and custom editorial nail design.]”',
    clientAttribution: '[Client Initials / Handle — Replace with Real Review]',
    serviceTag: 'Structured Hard Gel Set',
  },
];

/**
 * ============================================================================
 * 5. STRUCTURED DATA: FAQs (`src/data/faqs.ts` equivalent)
 * ============================================================================
 */
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isPolicyPlaceholder?: boolean;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-services',
    question: 'Which nail services and enhancement systems do you offer?',
    answer:
      'The Gleam Nails specializes in Gel-X extensions, structured hard gel, poly gel, acrylic enhancements, bespoke hand-painted nail art, and custom-sized reusable press-on nail sets. Each appointment begins with detailed nail prep to ensure clean aesthetics and lasting wear.',
  },
  {
    id: 'faq-custom-designs',
    question: 'Can I request a custom design or send inspiration photos before my appointment?',
    answer:
      'Yes. Custom nail art is at the heart of the studio. When submitting your booking request below, share your reference notes, preferred color palette, length, and finish (such as chrome, 3D sculpting, or micro-French) so the appropriate time and artistry tier can be reserved.',
  },
  {
    id: 'faq-booking',
    question: 'How does booking an appointment work?',
    answer:
      '[Editable Studio Policy Placeholder: Outline your exact deposit requirement, booking release schedule, and confirmation window here. Currently, clients compose their request on this site and send it directly via Instagram DM (@thegleamnails_) or WhatsApp for personal confirmation.]',
    isPolicyPlaceholder: true,
  },
  {
    id: 'faq-press-ons',
    question: 'How do custom handmade press-on nail orders work?',
    answer:
      '[Editable Press-On Policy Placeholder: Specify how clients submit nail measurements (e.g., sizing kit vs. millimeter guide), estimated creation turnaround time, shipping/pickup options, and what is included in each custom box.]',
    isPolicyPlaceholder: true,
  },
  {
    id: 'faq-cancellations',
    question: 'What is your policy on rescheduling, late arrivals, and cancellations?',
    answer:
      '[Editable Cancellation Policy Placeholder: Insert your official notice period (e.g., 24 or 48 hours), grace period for late arrivals, and deposit transfer terms so clients have clear expectations prior to booking.]',
    isPolicyPlaceholder: true,
  },
  {
    id: 'faq-aftercare',
    question: 'How should I prepare for my set and care for my nails afterward?',
    answer:
      'Arrive with bare nails unless a removal service has been added to your booking. Afterward, apply cuticle oil daily, wear gloves when handling harsh cleaning agents, and never use your nails as tools to preserve both the gloss finish and natural nail health.',
  },
];

/**
 * ============================================================================
 * 6. INSTAGRAM EDITORIAL GRID (`src/data/instagram.ts` equivalent)
 * ============================================================================
 */
const INSTAGRAM_POSTS = [
  {
    id: 'ig-01',
    caption: 'Velvet burgundy & mirror chrome study — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ig-02',
    caption: 'Soft rose pearl glaze in low light — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ig-03',
    caption: 'Sculpted chrome droplet textures — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ig-04',
    caption: 'Minimalist micro-French linework — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ig-05',
    caption: 'Custom handmade press-on wardrobe — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ig-06',
    caption: 'High-gloss evening crimson set — @thegleamnails_',
    imageUrl:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
  },
];

/**
 * ============================================================================
 * 7. REUSABLE MOTION & ATMOSPHERIC BLOOM PRIMITIVES
 * ============================================================================
 */
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RoseBloomProps {
  className?: string;
  intensity?: 'subtle' | 'medium';
}

/**
 * Signature atmospheric "Bloom" effect:
 * A slow-breathing, out-of-focus rose & deep burgundy light passing through
 * translucent shadow. Automatically static when `prefers-reduced-motion` is active.
 */
const RoseBloom: React.FC<RoseBloomProps> = ({
  className = '',
  intensity = 'subtle',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const opacityRange =
    intensity === 'medium' ? [0.22, 0.36, 0.22] : [0.12, 0.22, 0.12];

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none rounded-full blur-[110px] md:blur-[140px] ${className}`}
      style={{
        background:
          'radial-gradient(circle, rgba(217,161,174,0.42) 0%, rgba(88,28,43,0.55) 48%, rgba(10,9,11,0) 75%)',
      }}
      animate={
        prefersReducedMotion
          ? { opacity: opacityRange[0], scale: 1 }
          : {
              opacity: opacityRange,
              scale: [0.96, 1.06, 0.96],
            }
      }
      transition={{
        duration: 11,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.85,
        delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * ============================================================================
 * 8. OWNER SETUP & DEPLOYMENT GUIDE MODAL (Embedded README.md)
 * ============================================================================
 */
interface OwnerGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OwnerGuideModal: React.FC<OwnerGuideModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="owner-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#141216] p-6 text-[#F3EEE9] shadow-2xl sm:p-10"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9A1AE]">
                  Documentation & Maintenance
                </p>
                <h2
                  id="owner-guide-title"
                  className="mt-1 font-serif text-2xl font-normal tracking-tight sm:text-3xl"
                >
                  Owner Setup, Customization & Deployment Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close setup guide"
                className="border border-white/15 p-2 text-[#F3EEE9]/70 transition hover:border-[#D9A1AE] hover:text-[#F3EEE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#F3EEE9]/80">
              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  1. Local Setup & Running in VS Code
                </h3>
                <pre className="mt-2 overflow-x-auto border border-white/10 bg-[#0A090B] p-4 font-mono text-xs text-[#D9A1AE]">
{`npm create vite@latest the-gleam-nails -- --template react-ts
cd the-gleam-nails
npm install framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm run dev`}
                </pre>
              </section>

              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  2. Replacing Sample Images with Your Instagram Photography
                </h3>
                <p className="mt-1">
                  Create a <code className="text-[#D9A1AE]">public/images/</code> folder in your project root, add your high-resolution nail photographs (e.g., <code className="text-[#D9A1AE]">set-01.jpg</code>), and update the <code className="text-[#D9A1AE]">imageUrl</code> fields inside <code className="text-[#D9A1AE]">GALLERY_ITEMS</code> and <code className="text-[#D9A1AE]">INSTAGRAM_POSTS</code> to <code className="text-[#D9A1AE]">'/images/set-01.jpg'</code>.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  3. Updating Services, Starting Prices & Durations
                </h3>
                <p className="mt-1">
                  Locate <code className="text-[#D9A1AE]">SERVICES_DATA</code> at the top of the file. Replace the bracketed <code className="text-[#D9A1AE]">pricePlaceholder</code> and <code className="text-[#D9A1AE]">durationPlaceholder</code> strings with your official rates and appointment lengths.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  4. Configuring WhatsApp & Instagram Booking Links
                </h3>
                <p className="mt-1">
                  In <code className="text-[#D9A1AE]">BRAND_CONFIG</code>, add your international phone number (digits only, e.g., <code className="text-[#D9A1AE]">'15551234567'</code>) to <code className="text-[#D9A1AE]">whatsappPhoneNumber</code>. Once set, the booking form automatically activates a direct one-click WhatsApp pre-filled message button alongside Instagram DM (<code className="text-[#D9A1AE]">@thegleamnails_</code>).
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  5. Building & Deploying to Vercel via GitHub
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                  <li>Run <code className="text-[#D9A1AE]">npm run build</code> to verify there are zero TypeScript or bundle errors.</li>
                  <li>Initialize Git and push your repository to GitHub (<code className="text-[#D9A1AE]">git init &amp;&amp; git add . &amp;&amp; git commit -m "Initial launch"</code>).</li>
                  <li>Import the GitHub repository into <strong>Vercel</strong> (Framework Preset: <strong>Vite</strong>) and click <strong>Deploy</strong>.</li>
                </ol>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * ============================================================================
 * 9. MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export function App() {
  const prefersReducedMotion = useReducedMotion();

  // Navigation & Mobile Drawer State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ownerGuideOpen, setOwnerGuideOpen] = useState(false);

  // Gallery Filter & Lightbox State
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // FAQ Accordion State
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-services');

  // Booking Concierge Form State
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    contactMethod: 'Instagram DM',
    contactHandle: '',
    preferredService: SERVICES_DATA[0].name,
    preferredDate: '',
    inspirationNotes: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [preparedInquiry, setPreparedInquiry] = useState<string | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // Hero Parallax Scroll Setup
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '14%']
  );
  const heroImageScale = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1.03, 1.12]
  );

  // Inject Google Fonts & Document Metadata
  useEffect(() => {
    document.title = 'The Gleam Nails | Custom Nail Art & Luxury Nail Designs';

    const existingFontLink = document.getElementById('gleam-google-fonts');
    if (!existingFontLink) {
      const link = document.createElement('link');
      link.id = 'gleam-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }

    // Set dark background on body to prevent white overscroll flash
    document.body.style.backgroundColor = '#0A090B';
    document.body.style.color = '#F3EEE9';
  }, []);

  // Scroll listener for transparent -> dark glass header transition
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Filtered Gallery Items
  const filteredGallery = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Lightbox Keyboard Navigation & Body Scroll Lock
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredGallery.length]);

  // Smooth Scroll Helper
  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  // Pre-fill Booking Form from a Service Card or Lightbox Design
  const handleSelectForBooking = (options: {
    serviceName?: string;
    designNote?: string;
  }) => {
    setLightboxIndex(null);
    setBookingForm((prev) => ({
      ...prev,
      preferredService: options.serviceName || prev.preferredService,
      inspirationNotes: options.designNote
        ? options.designNote
        : prev.inspirationNotes,
    }));
    setPreparedInquiry(null);
    scrollToSection('contact');
  };

  // Validate & Prepare Honest Booking Concierge Message
  const handlePrepareBookingInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!bookingForm.customerName.trim()) {
      errors.customerName = 'Please enter your name.';
    }
    if (!bookingForm.contactHandle.trim()) {
      errors.contactHandle =
        bookingForm.contactMethod === 'Instagram DM'
          ? 'Please enter your Instagram @handle so we can reply.'
          : bookingForm.contactMethod === 'WhatsApp'
          ? 'Please enter your WhatsApp phone number.'
          : 'Please enter your email address.';
    }
    if (!bookingForm.preferredService) {
      errors.preferredService = 'Please select a service.';
    }
    if (!bookingForm.preferredDate.trim()) {
      errors.preferredDate = 'Please share your preferred date or timeframe.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const formattedSummary = [
      `THE GLEAM NAILS — Appointment Inquiry`,
      `------------------------------------`,
      `Name: ${bookingForm.customerName.trim()}`,
      `Preferred Contact (${bookingForm.contactMethod}): ${bookingForm.contactHandle.trim()}`,
      `Service: ${bookingForm.preferredService}`,
      `Preferred Date / Window: ${bookingForm.preferredDate.trim()}`,
      `Design Inspiration / Notes: ${
        bookingForm.inspirationNotes.trim() || 'Open to artist recommendation'
      }`,
    ].join('\n');

    setPreparedInquiry(formattedSummary);
    setCopiedSuccess(false);
  };

  const handleCopyInquiry = async () => {
    if (!preparedInquiry) return;
    try {
      await navigator.clipboard.writeText(preparedInquiry);
      setCopiedSuccess(true);
      setTimeout(() => setCopiedSuccess(false), 3000);
    } catch {
      setCopiedSuccess(false);
    }
  };

  const whatsappDirectHref = useMemo(() => {
    if (!preparedInquiry || !BRAND_CONFIG.whatsappPhoneNumber) return null;
    const digits = BRAND_CONFIG.whatsappPhoneNumber.replace(/\D/g, '');
    if (!digits) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(preparedInquiry)}`;
  }, [preparedInquiry]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#0A090B] text-[#F3EEE9] antialiased selection:bg-[#581C2B] selection:text-[#F3EEE9]"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Custom Utility Styles for Editorial Serif & Subtle Grain */}
      <style>{`
        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .luxury-divider {
          background: linear-gradient(90deg, rgba(243,238,233,0.04) 0%, rgba(217,161,174,0.28) 50%, rgba(243,238,233,0.04) 100%);
        }
      `}</style>

      {/* =====================================================================
          A. NAVIGATION BAR
      ===================================================================== */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-white/10 bg-[#0A090B]/85 py-4 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#0A090B]/80 via-[#0A090B]/35 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A1AE]"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#D9A1AE]/40 font-editorial text-sm tracking-widest text-[#D9A1AE] transition-colors group-hover:border-[#D9A1AE] group-hover:bg-[#581C2B]/40">
              {BRAND_CONFIG.shortMonogram}
            </span>
            <span className="font-editorial text-lg tracking-[0.26em] text-[#F3EEE9] sm:text-xl">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {[
              { label: 'Home', id: 'home' },
              { label: 'Nail Art', id: 'nail-art' },
              { label: 'Services', id: 'services' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="relative py-1 text-xs uppercase tracking-[0.22em] text-[#F3EEE9]/75 transition-colors hover:text-[#F3EEE9] focus:outline-none focus-visible:text-[#D9A1AE]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden border border-[#D9A1AE]/60 bg-[#581C2B]/55 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition-all duration-300 hover:border-[#D9A1AE] hover:bg-[#581C2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A1AE] sm:inline-flex"
            >
              Book an Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center border border-white/15 p-2.5 text-[#F3EEE9] transition hover:border-[#D9A1AE] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="overflow-hidden border-b border-white/10 bg-[#0A090B]/98 px-6 pb-8 pt-4 backdrop-blur-xl md:hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col space-y-4"
              >
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Nail Art', id: 'nail-art' },
                  { label: 'Services', id: 'services' },
                  { label: 'About', id: 'about' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="border-b border-white/5 py-2.5 text-left font-editorial text-2xl tracking-wide text-[#F3EEE9]/90 transition hover:text-[#D9A1AE]"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="mt-4 w-full border border-[#D9A1AE]/70 bg-[#581C2B] py-3.5 text-center text-xs uppercase tracking-[0.24em] text-[#F3EEE9]"
                >
                  Book an Appointment
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          B. CINEMATIC HERO SECTION
      ===================================================================== */}
      <section
        id="home"
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
      >
        {/* Background Editorial Photography with Parallax */}
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=2000&q=90"
            alt="Dramatic luxury macro portrait of glossy deep burgundy and metallic chrome nail artistry"
            className="h-full w-full object-cover object-center opacity-55"
          />
          {/* Rich Multi-Directional Editorial Vignette for Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A090B] via-[#0A090B]/82 to-[#0A090B]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A090B] via-transparent to-[#0A090B]/60" />
        </motion.div>

        {/* Signature Atmospheric Rose Light Bloom */}
        <RoseBloom
          intensity="medium"
          className="left-[-8%] top-[18%] h-[380px] w-[380px] sm:h-[540px] sm:w-[540px]"
        />

        {/* Hero Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-[1px] w-10 bg-[#D9A1AE]/70" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#D9A1AE]">
                Bespoke Nail Artistry &bull; {BRAND_CONFIG.instagramHandle}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.12, ease: LUXURY_EASE }}
              className="font-editorial text-5xl font-normal leading-[1.04] tracking-tight text-[#F3EEE9] sm:text-7xl lg:text-[5.5rem]"
            >
              Your nails.
              <br />
              <span className="italic text-[#F3EEE9]/95">Your signature.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#F3EEE9]/80 sm:text-lg"
            >
              Artfully crafted nails. Unmistakably yours. Sculpted Gel-X,
              structured hard gel, and hand-painted press-on sets finished with
              editorial precision.
            </motion.p>

            {/* Primary & Secondary Hero CTAs */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: LUXURY_EASE }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => scrollToSection('nail-art')}
                className="group inline-flex items-center justify-center gap-3 border border-[#D9A1AE]/75 bg-[#581C2B] px-8 py-4 text-xs uppercase tracking-[0.24em] text-[#F3EEE9] transition-all duration-300 hover:border-[#F3EEE9] hover:bg-[#6D2336] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A1AE]"
              >
                <span>Explore the Collection</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center border border-white/20 bg-[#141216]/70 px-8 py-4 text-xs uppercase tracking-[0.24em] text-[#F3EEE9]/90 backdrop-blur-sm transition-all duration-300 hover:border-[#D9A1AE]/70 hover:text-[#F3EEE9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A1AE]"
              >
                Book Your Set
              </button>
            </motion.div>
          </div>
        </div>

        {/* Restrained Animated Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollToSection('nail-art')}
          aria-label="Scroll to Featured Nail Art Gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#F3EEE9]/55 transition hover:text-[#D9A1AE]"
        >
          <span>Scroll</span>
          <span className="relative h-8 w-[1px] overflow-hidden bg-white/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-[#D9A1AE]"
              animate={
                prefersReducedMotion
                  ? { y: 0 }
                  : { y: ['-100%', '200%'] }
              }
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </span>
        </motion.button>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          C. FEATURED NAIL ART GALLERY ("Art worth a closer look.")
      ===================================================================== */}
      <section
        id="nail-art"
        className="relative py-24 sm:py-32"
      >
        <RoseBloom className="right-[-10%] top-[12%] h-[420px] w-[420px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          {/* Editorial Section Header */}
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                Curated Portfolio
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-6xl">
                Art worth a closer look.
              </h2>
              <p className="mt-3 text-base font-light text-[#F3EEE9]/70 sm:text-lg">
                Every set tells a different story.
              </p>
            </EditorialReveal>

            {/* Category Filter Pills */}
            <EditorialReveal delay={0.1}>
              <div
                role="tablist"
                aria-label="Filter nail designs by style"
                className="flex flex-wrap gap-2"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                        isActive
                          ? 'border-[#D9A1AE] bg-[#581C2B]/70 text-[#F3EEE9]'
                          : 'border-white/10 bg-[#141216]/80 text-[#F3EEE9]/65 hover:border-white/25 hover:text-[#F3EEE9]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </EditorialReveal>
          </div>

          {/* Asymmetric Editorial Masonry Grid */}
          <motion.div
            layout
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, idx) => {
                // Varied editorial proportions on desktop
                const spanClasses =
                  item.aspect === 'tall'
                    ? 'sm:row-span-2 aspect-[3/4] sm:aspect-auto sm:min-h-[540px]'
                    : item.aspect === 'portrait'
                    ? 'aspect-[4/5]'
                    : 'aspect-square';

                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    className={`group relative overflow-hidden border border-white/10 bg-[#141216] ${spanClasses}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect ${item.title} (${item.category})`}
                      className="relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A1AE]"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Subtle Permanent Bottom Scrim + Hover Deepening */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A090B]/95 via-[#0A090B]/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                      {/* Editorial Metadata Overlay */}
                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-7">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-[0.26em] text-[#D9A1AE]">
                            {item.category}
                          </span>
                          <span className="translate-y-1 text-[10px] uppercase tracking-[0.2em] text-[#F3EEE9]/70 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            Inspect &rarr;
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-2xl font-normal text-[#F3EEE9] transition-transform duration-300 group-hover:-translate-y-0.5">
                          {item.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-xs font-light text-[#F3EEE9]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {item.medium} &bull; {item.finish}
                        </p>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          D. SIGNATURE SERVICES ("The art of the perfect set.")
      ===================================================================== */}
      <section
        id="services"
        className="relative bg-[#0E0C10] py-24 sm:py-32"
      >
        <RoseBloom className="left-[5%] bottom-[10%] h-[400px] w-[400px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="max-w-2xl">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                Service Menu
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-6xl">
                The art of the perfect set.
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#F3EEE9]/70 sm:text-base">
                Every appointment is tailored to your nail structure, lifestyle,
                and aesthetic vision. Starting investment and appointment
                durations below are marked as editable studio placeholders.
              </p>
            </EditorialReveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, index) => (
              <EditorialReveal
                key={service.id}
                delay={index * 0.05}
                className="flex flex-col justify-between bg-[#141216] p-8 transition-colors duration-300 hover:bg-[#19161C] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-editorial text-lg italic text-[#D9A1AE]">
                      {service.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#F3EEE9]/50">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-3xl font-normal text-[#F3EEE9]">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#F3EEE9]/75">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/5 pt-4 text-xs text-[#F3EEE9]/65">
                    {service.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-[#D9A1AE]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Editable Price & Duration Placeholders + Booking Action */}
                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2 text-[#F3EEE9]/85">
                      <span className="uppercase tracking-[0.16em] text-[#F3EEE9]/45">
                        Investment
                      </span>
                      <span className="font-medium text-[#D9A1AE]">
                        {service.pricePlaceholder}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[#F3EEE9]/85">
                      <span className="uppercase tracking-[0.16em] text-[#F3EEE9]/45">
                        Duration
                      </span>
                      <span className="text-[#F3EEE9]/75">
                        {service.durationPlaceholder}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectForBooking({ serviceName: service.name })
                    }
                    className="mt-6 flex w-full items-center justify-between border border-white/15 bg-[#0A090B]/60 px-4 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F3EEE9] transition-all duration-300 hover:border-[#D9A1AE] hover:bg-[#581C2B]/60"
                  >
                    <span>Request This Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D9A1AE]" />
                  </button>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          E. BRAND STORY ("Made with intention. Finished with a little gleam.")
      ===================================================================== */}
      <section id="about" className="relative py-24 sm:py-32">
        <RoseBloom
          intensity="medium"
          className="right-[8%] top-[22%] h-[420px] w-[420px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Split Photograph */}
            <EditorialReveal className="lg:col-span-6">
              <div className="relative overflow-hidden border border-white/15 bg-[#141216] p-3">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85"
                    alt="Editorial close-up showcasing luminous pearl finish and clean nail architecture"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.24em] text-[#F3EEE9]/50">
                  <span>{BRAND_CONFIG.name}</span>
                  <span>Precision &bull; Individuality &bull; Gloss</span>
                </div>
              </div>
            </EditorialReveal>

            {/* Brand Narrative */}
            <EditorialReveal delay={0.12} className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                The Studio Philosophy
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.1] tracking-tight text-[#F3EEE9] sm:text-5xl lg:text-6xl">
                Made with intention. Finished with a little gleam.
              </h2>

              <div className="mt-8 space-y-5 text-base font-light leading-relaxed text-[#F3EEE9]/80">
                <p>
                  At <strong className="font-normal text-[#F3EEE9]">The Gleam Nails</strong>,
                  nail artistry is approached as quiet luxury and wearable
                  design. Rather than rushed, assembly-line appointments, every
                  set is built around clean preparation, balanced structure, and
                  details tailored specifically to your hands.
                </p>
                <p>
                  Whether you gravitate toward translucent blush overlays,
                  liquid-mirror chrome, sculptural 3D textures, or reusable
                  custom-fitted press-on sets, each design is crafted to feel
                  intentional, refined, and unmistakably personal.
                </p>
                <p className="border-l border-[#D9A1AE]/50 pl-4 text-sm italic text-[#F3EEE9]/65">
                  [Editable Artist Note Placeholder: Add a short personal welcome
                  message, your studio location neighborhood, or your creative
                  specialty here when ready.]
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    Bespoke
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Hand-Crafted Sets
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    Reusable
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Custom Press-Ons
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    Editorial
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Detail &amp; Finish
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          F. HOW BOOKING WORKS & HONEST INTERACTIVE BOOKING CONCIERGE
      ===================================================================== */}
      <section
        id="contact"
        className="relative bg-[#0E0C10] py-24 sm:py-32"
      >
        <RoseBloom className="left-[-8%] top-[15%] h-[440px] w-[440px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: 3-Step Process */}
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                  Appointments &amp; Custom Orders
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-5xl">
                  Reserve your next set.
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#F3EEE9]/70">
                  Compose your appointment or custom press-on inquiry below. Once
                  validated, you can send your formatted details directly via
                  Instagram DM or WhatsApp.
                </p>

                <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
                  {[
                    {
                      step: '01',
                      title: 'Discover your style.',
                      desc: 'Explore the portfolio to note shapes, finishes, and art details that resonate with your aesthetic.',
                    },
                    {
                      step: '02',
                      title: 'Choose your service.',
                      desc: 'Select Gel-X, hard gel, poly gel, acrylics, or a custom reusable press-on wardrobe.',
                    },
                    {
                      step: '03',
                      title: 'Book your appointment.',
                      desc: 'Prepare your inquiry summary and send it directly to @thegleamnails_ to finalize your date.',
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-5">
                      <span className="font-editorial text-2xl italic text-[#D9A1AE]">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl font-normal text-[#F3EEE9]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-light leading-relaxed text-[#F3EEE9]/65">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct Social Shortcut */}
                <div className="mt-10 border border-white/10 bg-[#141216] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D9A1AE]">
                    Direct Social Concierge
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F3EEE9]/70">
                    Prefer to message right away? Reach out on Instagram at{' '}
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F3EEE9] underline decoration-[#D9A1AE]/60 underline-offset-4 hover:text-[#D9A1AE]"
                    >
                      {BRAND_CONFIG.instagramHandle}
                    </a>
                    .
                  </p>
                </div>
              </EditorialReveal>
            </div>

            {/* Right Column: Honest Booking Concierge Composer */}
            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <div className="border border-white/12 bg-[#141216] p-6 sm:p-10">
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="font-editorial text-2xl font-normal text-[#F3EEE9] sm:text-3xl">
                      Appointment &amp; Custom Set Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#F3EEE9]/60">
                      Required fields are marked with *. Your message is
                      formatted locally for direct sending.
                    </p>
                  </div>

                  <form
                    onSubmit={handlePrepareBookingInquiry}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Customer Name */}
                      <div>
                        <label
                          htmlFor="customerName"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                        >
                          Your Name *
                        </label>
                        <input
                          id="customerName"
                          type="text"
                          value={bookingForm.customerName}
                          onChange={(e) =>
                            setBookingForm({
                              ...bookingForm,
                              customerName: e.target.value,
                            })
                          }
                          placeholder="e.g., Camille Laurent"
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                        />
                        {formErrors.customerName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9A1AE]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{formErrors.customerName}</span>
                          </p>
                        )}
                      </div>

                      {/* Preferred Contact Method */}
                      <div>
                        <label
                          htmlFor="contactMethod"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                        >
                          Preferred Contact Method *
                        </label>
                        <select
                          id="contactMethod"
                          value={bookingForm.contactMethod}
                          onChange={(e) =>
                            setBookingForm({
                              ...bookingForm,
                              contactMethod: e.target.value,
                            })
                          }
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] focus:border-[#D9A1AE] focus:outline-none"
                        >
                          <option value="Instagram DM">Instagram DM</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Email">Email</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Contact Handle / Phone / Email */}
                      <div>
                        <label
                          htmlFor="contactHandle"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                        >
                          {bookingForm.contactMethod === 'Instagram DM'
                            ? 'Your Instagram @Handle *'
                            : bookingForm.contactMethod === 'WhatsApp'
                            ? 'Your WhatsApp Number *'
                            : 'Your Email Address *'}
                        </label>
                        <input
                          id="contactHandle"
                          type="text"
                          value={bookingForm.contactHandle}
                          onChange={(e) =>
                            setBookingForm({
                              ...bookingForm,
                              contactHandle: e.target.value,
                            })
                          }
                          placeholder={
                            bookingForm.contactMethod === 'Instagram DM'
                              ? '@yourhandle'
                              : bookingForm.contactMethod === 'WhatsApp'
                              ? '+1 (555) 000-0000'
                              : 'you@example.com'
                          }
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                        />
                        {formErrors.contactHandle && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9A1AE]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{formErrors.contactHandle}</span>
                          </p>
                        )}
                      </div>

                      {/* Preferred Service */}
                      <div>
                        <label
                          htmlFor="preferredService"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                        >
                          Preferred Service *
                        </label>
                        <select
                          id="preferredService"
                          value={bookingForm.preferredService}
                          onChange={(e) =>
                            setBookingForm({
                              ...bookingForm,
                              preferredService: e.target.value,
                            })
                          }
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] focus:border-[#D9A1AE] focus:outline-none"
                        >
                          {SERVICES_DATA.map((svc) => (
                            <option key={svc.id} value={svc.name}>
                              {svc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Date / Window */}
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                      >
                        Preferred Date or Timeframe *
                      </label>
                      <input
                        id="preferredDate"
                        type="text"
                        value={bookingForm.preferredDate}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            preferredDate: e.target.value,
                          })
                        }
                        placeholder="e.g., Next Friday afternoon, or Dec 18 for custom press-on delivery"
                        className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                      />
                      {formErrors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9A1AE]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{formErrors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Design Inspiration / Notes */}
                    <div>
                      <label
                        htmlFor="inspirationNotes"
                        className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                      >
                        Design Inspiration, Shape &amp; Notes
                      </label>
                      <textarea
                        id="inspirationNotes"
                        rows={3}
                        value={bookingForm.inspirationNotes}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            inspirationNotes: e.target.value,
                          })
                        }
                        placeholder="Share preferred length (short/medium/long), shape (almond/coffin/oval), color palette, chrome or 3D accents, and whether you need removal..."
                        className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full border border-[#D9A1AE]/75 bg-[#581C2B] py-4 text-xs uppercase tracking-[0.24em] text-[#F3EEE9] transition-all duration-300 hover:border-[#F3EEE9] hover:bg-[#6D2336]"
                    >
                      Prepare Booking Message
                    </button>
                  </form>

                  {/* Honest Prepared Inquiry & Direct Handoff Panel */}
                  <AnimatePresence>
                    {preparedInquiry && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-8 border border-[#D9A1AE]/45 bg-[#0A090B] p-6"
                      >
                        <div className="flex items-start gap-3">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A1AE]" />
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-[#D9A1AE]">
                              Inquiry Ready to Send — Not Yet Submitted
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#F3EEE9]/75">
                              {BRAND_CONFIG.bookingNotice}
                            </p>
                          </div>
                        </div>

                        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-white/10 bg-[#141216] p-4 font-mono text-xs leading-relaxed text-[#F3EEE9]/90">
                          {preparedInquiry}
                        </pre>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                          <button
                            type="button"
                            onClick={handleCopyInquiry}
                            className="inline-flex items-center justify-center gap-2 border border-white/20 bg-[#141216] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                          >
                            {copiedSuccess ? (
                              <>
                                <Check className="h-4 w-4 text-[#D9A1AE]" />
                                <span>Copied to Clipboard</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 text-[#D9A1AE]" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>

                          <a
                            href={BRAND_CONFIG.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleCopyInquiry}
                            className="inline-flex items-center justify-center gap-2 border border-[#D9A1AE]/70 bg-[#581C2B] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:bg-[#6D2336]"
                          >
                            <Instagram className="h-4 w-4" />
                            <span>Copy &amp; Open Instagram DM</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>

                          {whatsappDirectHref ? (
                            <a
                              href={whatsappDirectHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#141216] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                            >
                              <MessageSquare className="h-4 w-4 text-[#D9A1AE]" />
                              <span>Send via WhatsApp</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setOwnerGuideOpen(true)}
                              className="inline-flex items-center justify-center gap-2 border border-white/10 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/50 transition hover:border-white/25 hover:text-[#F3EEE9]/80"
                            >
                              <SlidersHorizontal className="h-3.5 w-3.5" />
                              <span>Configure WhatsApp Number</span>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          G. TESTIMONIALS (Clearly Labeled Development Placeholders)
      ===================================================================== */}
      <section className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                  Client Notes
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-5xl">
                  Words from the chair.
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#F3EEE9]/45">
                [Sample Placeholders — Replace with Verified Client Reviews]
              </p>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS_PLACEHOLDERS.map((item, idx) => (
              <EditorialReveal
                key={item.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between border border-white/10 bg-[#141216] p-8"
              >
                <div>
                  <span className="inline-block border border-[#D9A1AE]/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#D9A1AE]">
                    {item.label}
                  </span>
                  <blockquote className="mt-6 font-editorial text-xl italic leading-relaxed text-[#F3EEE9]/90">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="mt-8 border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-[#F3EEE9]/80">
                    {item.clientAttribution}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/45">
                    {item.serviceTag}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          H. INSTAGRAM INTEGRATION ("More gleam on Instagram.")
      ===================================================================== */}
      <section className="relative bg-[#0E0C10] py-24 sm:py-28">
        <RoseBloom className="right-[12%] bottom-[12%] h-[360px] w-[360px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                  {BRAND_CONFIG.instagramHandle}
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-5xl">
                  More gleam on Instagram.
                </h2>
              </div>

              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-[#D9A1AE]/60 bg-[#141216] px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F3EEE9] transition-all duration-300 hover:border-[#D9A1AE] hover:bg-[#581C2B]/60"
              >
                <Instagram className="h-4 w-4 text-[#D9A1AE]" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </EditorialReveal>

          {/* 6-Tile Editorial Instagram Grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <EditorialReveal key={post.id} delay={idx * 0.04}>
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${post.caption} on Instagram`}
                  className="group relative block aspect-square overflow-hidden border border-white/10 bg-[#141216]"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0A090B]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Instagram className="h-5 w-5 text-[#F3EEE9]" />
                  </div>
                </a>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          I. FREQUENTLY ASKED QUESTIONS (Accessible Accordion)
      ===================================================================== */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <EditorialReveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
              Studio Details
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-5xl">
              Frequently asked questions.
            </h2>
          </EditorialReveal>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-6 py-2 text-left focus:outline-none focus-visible:text-[#D9A1AE]"
                    >
                      <span className="font-editorial text-2xl font-normal text-[#F3EEE9] sm:text-[1.65rem]">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-[#D9A1AE]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-3 pt-3 text-sm font-light leading-relaxed text-[#F3EEE9]/75 sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          J. LUXURY FOOTER
      ===================================================================== */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#080709] pt-20 pb-12">
        <RoseBloom className="left-1/2 bottom-[-15%] h-[360px] w-[560px] -translate-x-1/2" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <p className="font-editorial text-2xl tracking-[0.24em] text-[#F3EEE9]">
                {BRAND_CONFIG.name}
              </p>
              <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#F3EEE9]/65">
                {BRAND_CONFIG.tagline} Specializing in Gel-X, hard gel, poly
                gel, acrylics, and custom handmade press-on nails.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="border border-[#D9A1AE]/70 bg-[#581C2B]/70 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#F3EEE9] transition hover:bg-[#581C2B]"
                >
                  Book Your Set
                </button>
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9]/80 transition hover:border-[#D9A1AE] hover:text-[#F3EEE9]"
                >
                  <Instagram className="h-4 w-4 text-[#D9A1AE]" />
                  <span>{BRAND_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Services Quick Links */}
            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9A1AE]">
                Services
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#F3EEE9]/70">
                {SERVICES_DATA.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectForBooking({ serviceName: service.name })
                      }
                      className="text-left transition hover:text-[#D9A1AE]"
                    >
                      {service.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editable Contact & Studio Details */}
            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9A1AE]">
                Studio &amp; Inquiries
              </p>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#F3EEE9]/65">
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Instagram
                  </span>
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3EEE9]/85 hover:text-[#D9A1AE]"
                  >
                    {BRAND_CONFIG.instagramHandle}
                  </a>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Location
                  </span>
                  <span>{BRAND_CONFIG.studioLocationPlaceholder}</span>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Hours
                  </span>
                  <span>{BRAND_CONFIG.studioHoursPlaceholder}</span>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Direct Email
                  </span>
                  <span>{BRAND_CONFIG.contactEmailPlaceholder}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F3EEE9]/45 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights
              reserved.
            </p>
            <button
              type="button"
              onClick={() => setOwnerGuideOpen(true)}
              className="inline-flex items-center gap-2 text-[#F3EEE9]/55 transition hover:text-[#D9A1AE]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Owner Customization &amp; Deployment Guide</span>
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          ACCESSIBLE LIGHTBOX MODAL FOR FEATURED GALLERY
      ===================================================================== */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#141216] lg:grid-cols-12"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Viewport */}
              <div className="relative bg-[#0A090B] lg:col-span-7">
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.alt}
                  className="max-h-[60vh] w-full object-cover lg:h-[74vh] lg:max-h-none"
                />

                {/* Previous / Next Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredGallery.length) %
                        filteredGallery.length
                    )
                  }
                  aria-label="Previous nail design"
                  className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/20 bg-[#0A090B]/80 p-3 text-[#F3EEE9] backdrop-blur-sm transition hover:border-[#D9A1AE]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                  }
                  aria-label="Next nail design"
                  className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/20 bg-[#0A090B]/80 p-3 text-[#F3EEE9] backdrop-blur-sm transition hover:border-[#D9A1AE]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Editorial Details Sidebar */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#D9A1AE]">
                      {activeLightboxItem.category} &bull; {lightboxIndex + 1}{' '}
                      / {filteredGallery.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close lightbox"
                      className="border border-white/15 p-2 text-[#F3EEE9]/70 transition hover:border-[#D9A1AE] hover:text-[#F3EEE9]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-5 font-editorial text-3xl font-normal text-[#F3EEE9]">
                    {activeLightboxItem.title}
                  </h3>

                  <p className="mt-4 text-sm font-light leading-relaxed text-[#F3EEE9]/75">
                    {activeLightboxItem.editorialNote}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.18em] text-[#F3EEE9]/45">
                        System / Base
                      </dt>
                      <dd className="mt-1 text-[#F3EEE9]/90">
                        {activeLightboxItem.medium}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.18em] text-[#F3EEE9]/45">
                        Finish &amp; Technique
                      </dt>
                      <dd className="mt-1 text-[#F3EEE9]/90">
                        {activeLightboxItem.finish}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectForBooking({
                        designNote: `Inspired by "${activeLightboxItem.title}" (${activeLightboxItem.category} — ${activeLightboxItem.finish}).`,
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 border border-[#D9A1AE]/75 bg-[#581C2B] py-3.5 text-xs uppercase tracking-[0.22em] text-[#F3EEE9] transition hover:bg-[#6D2336]"
                  >
                    <span>Request a Similar Set</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Owner Setup & Deployment Guide Modal */}
      <OwnerGuideModal
        isOpen={ownerGuideOpen}
        onClose={() => setOwnerGuideOpen(false)}
      />
    </div>
  );
}

export default App;