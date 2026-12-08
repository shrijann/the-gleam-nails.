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
  Menu,
  ExternalLink,
  AlertCircle,
  BookOpen,
  MessageSquare,
  MapPin,
  Mail,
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
 * 1. BRAND CONFIGURATION & CUSTOMIZATION
 * ============================================================================
 */
const WEB3FORMS_ACCESS_KEY = 'b29ccb91-9320-4e2f-9f16-2460f550f3bc';

const BRAND_CONFIG = {
  name: 'THE GLEAM NAILS',
  shortMonogram: 'TG',
  tagline: 'Artfully crafted nails. Unmistakably yours.',
  instagramHandle: '@thegleamnails_',
  instagramUrl: 'https://www.instagram.com/thegleamnails_/',
  facebookName: 'Thegleamnails on Facebook',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61583214448503&locale=fy_NL#',
  artists: ['@nitisaaa.bjr', '@sayami_nickey'],
  whatsappPhoneNumber: '9779748461761',
  phoneDisplay: '+977 9748461761',
  contactEmail: 'nitisabajracharya@gmail.com',
  studioLocation: 'Huprachaur, Hetauda-4, Nepal (Home-Based Nail Studio)',
  mapsUrl: 'https://maps.app.goo.gl/zRiNecYdC6tdrb7S7',
  studioHours: 'By Appointment • Flexible timing depending on design & prep',
  pricingNote: 'Contact us or DM us for exact pricing based on length, shape & design.',
  durationNote:
    'Session timing is an estimate—intricate 3D art, removals, or longer extensions may take extra time.',
};

/**
 * ============================================================================
 * 2. STRUCTURED DATA: GALLERY
 * ============================================================================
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
    medium: 'Soft Gel-X Almond Extensions',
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
    medium: 'Custom Handmade Press-On Nails',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=1200&q=85',
    alt: 'Luxury custom press-on nail set displayed with deep red and soft neutral tones',
    editorialNote:
      'Bespoke 10-piece custom-fitted handmade press-on set crafted for multiple wears.',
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
    medium: 'Cuticle Care & Hard Gel',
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
    medium: 'Soft Gel-X Medium Oval',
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
    medium: 'Custom Mixed-Media 3D Nail Art',
    aspect: 'square',
    imageUrl:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85',
    alt: 'Textural 3D luxury beauty editorial detail in soft pearl and rose undertones',
    editorialNote:
      'Tactile three-dimensional linework inspired by couture draping and iridescent pearl finishes.',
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
 * 3. STRUCTURED DATA: SERVICES
 * ============================================================================
 */
export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  priceText: string;
  durationText: string;
  highlights: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'soft-gel-x',
    number: '01',
    name: 'Soft Gel-X',
    subtitle: 'Featherlight Soft-Gel Extensions',
    description:
      'Full-cover soft gel extensions tailored to your natural nail bed for immediate length, refined curvature, and gentle soak-off removal.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Varies by length & art (extra time if needed)',
    highlights: ['Custom shape & length', 'Includes clean cuticle prep', 'Ideal canvas for nail art'],
  },
  {
    id: 'hard-gel',
    number: '02',
    name: 'Hard Gel',
    subtitle: 'Structured Strength & Natural Elegance',
    description:
      'High-durability builder gel engineered to reinforce natural nails or sculpt resilient extensions with a crisp apex and glassy gloss.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Varies by set & prep (extra time if needed)',
    highlights: ['Structured overlay or sculpted length', 'Long-wear durability', 'High-gloss finish'],
  },
  {
    id: 'poly-gel',
    number: '03',
    name: 'Poly Gel',
    subtitle: 'Hybrid Control & Sculptural Balance',
    description:
      'Combining the lightweight feel of gel with the structural stability of acrylic for balanced, comfortable extensions crafted with precision.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Varies by length & shape (extra time if needed)',
    highlights: ['Flexible yet strong wear', 'Custom-tailored nail architecture', 'Smooth, refined profile'],
  },
  {
    id: 'acrylic-nails',
    number: '04',
    name: 'Acrylic Nails',
    subtitle: 'Classic High-Structure Sculpting',
    description:
      'Precision sculpting for clients desiring crisp edges, dramatic silhouettes, and enduring structural integrity.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Varies by length & design (extra time if needed)',
    highlights: ['Coffin, almond, square & stiletto', 'Strong structural hold', 'Custom base & finish'],
  },
  {
    id: '3d-nail-art',
    number: '05',
    name: '3D Nail Art & Custom Designs',
    subtitle: 'Bespoke Hand-Painted & Dimensional Artistry',
    description:
      'From mirror chrome, aura blends, and micro-French tips to sculpted 3D textures—each set is crafted around your reference ideas.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Extra time allotted for intricate 3D details',
    highlights: ['Sculpted 3D textures & charms', 'Chrome, cat-eye & hand-painted art', 'Custom reference matching'],
  },
  {
    id: 'custom-press-ons',
    number: '06',
    name: 'Custom Handmade Press-On Nails',
    subtitle: 'Reusable Couture Sets Made to Order',
    description:
      'Handmade, salon-grade press-on sets sized individually to your nails—great for events, everyday wear, and multiple re-uses.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Handmade to order • DM for turnaround',
    highlights: ['Custom-sized to your nails', 'Reusable with gentle care', 'Available via DM / Facebook'],
  },
  {
    id: 'toe-nail-extensions',
    number: '07',
    name: 'Toe Nail Extensions',
    subtitle: 'Clean, Symmetrical Pedicure Sculpting',
    description:
      'Refined gel or acrylic toe nail extensions shaped neatly for a polished, sandal-ready look with optional matching polish or art.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Varies by prep & design (extra time if needed)',
    highlights: ['Even, natural-looking shape', 'Clean cuticle detailing', 'Gloss or custom accent finish'],
  },
  {
    id: 'remove-hard-gel',
    number: '08',
    name: 'Remove Hard Gel',
    subtitle: 'Careful & Gentle Product Removal',
    description:
      'Safe removal of hard gel or extensions with careful filing/soak-off and nail care to keep your natural nails healthy.',
    priceText: 'Contact us / DM us for pricing',
    durationText: 'Depends on product thickness (extra time if needed)',
    highlights: ['Protects natural nail plate', 'Gentle finishing care', 'Great before a fresh set or break'],
  },
];

/**
 * ============================================================================
 * 4. STRUCTURED DATA: TESTIMONIALS (REAL CLIENT FEEDBACK)
 * ============================================================================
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
    id: 'review-01',
    label: 'Verified Client',
    quote:
      '“Loved your work! You did such an amazing job with my nails—I am definitely coming back for my next set.”',
    clientAttribution: '@sitshhh_shrestha • Instagram DM',
    serviceTag: 'Studio Nail Set',
  },
  {
    id: 'review-02',
    label: 'Verified Client',
    quote:
      '“My set arrived safely and I absolutely love how my nails turned out—can’t wait to come back again.”',
    clientAttribution: 'Aash (@mahat2194) • Instagram DM',
    serviceTag: 'Custom Nail Set',
  },
  {
    id: 'review-03',
    label: 'Verified Client',
    quote:
      '“Everyone has been complimenting my nails—thank you so much for crafting such a gorgeous set.”',
    clientAttribution: 'Manisha Gupta • Messenger',
    serviceTag: 'Custom Press-On & Art',
  },
  {
    id: 'review-04',
    label: 'Verified Client',
    quote:
      '“My nails have been getting so many compliments—every detail looks so clean and eye-catching.”',
    clientAttribution: 'Client Story Reply • Instagram',
    serviceTag: 'Editorial Nail Art',
  },
  {
    id: 'review-05',
    label: 'Verified Client',
    quote:
      '“Just received my press-on nails and they are honestly so pretty—the design, little details, and quality look even better in person. Definitely ordering again!”',
    clientAttribution: '@mokschhyada_ • Instagram DM',
    serviceTag: 'Custom Press-On Nails',
  },
];

/**
 * ============================================================================
 * 5. STRUCTURED DATA: FAQs
 * ============================================================================
 */
interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-location-artists',
    question: 'Where is The Gleam Nails located and who are the artists?',
    answer:
      'The Gleam Nails is a home-based nail studio located in Huprachaur, Hetauda-4, Nepal (Google Maps: https://maps.app.goo.gl/zRiNecYdC6tdrb7S7). It is operated by home-based nail technicians @nitisaaa.bjr and @sayami_nickey.',
  },
  {
    id: 'faq-services',
    question: 'Which nail services do you offer?',
    answer:
      'We offer Soft Gel-X, hard gel, poly gel, acrylic extensions, 3D nail art, custom handmade press-on nail sets, toe nail extensions, and hard gel removal.',
  },
  {
    id: 'faq-pricing',
    question: 'How do I check prices for a set or press-on order?',
    answer:
      'Because every design varies by nail length, shape, 3D details, and customization, please contact us or DM us on Instagram, WhatsApp, Facebook (Thegleamnails on Facebook: https://www.facebook.com/profile.php?id=61583214448503&locale=fy_NL#), or Gmail (nitisabajracharya@gmail.com) with your design idea for pricing.',
  },
  {
    id: 'faq-duration',
    question: 'What if my appointment or custom set takes more time than estimated?',
    answer:
      'Estimated session times are flexible guidelines. Intricate 3D nail art, removals, or longer extensions can take additional time—we always allow extra buffer time so your nails are finished with care rather than rushed.',
  },
  {
    id: 'faq-booking',
    question: 'How do I book an appointment or order custom press-ons?',
    answer:
      'Submit the booking form to send via Email, open WhatsApp with your pre-filled details, or copy your message and open Instagram DM (@thegleamnails_), or tap Gmail / WhatsApp / Instagram / Facebook below.',
  },
  {
    id: 'faq-aftercare',
    question: 'How should I care for my nails after an appointment?',
    answer:
      'Avoid using your nails as tools to open cans or peel labels, apply cuticle oil regularly, and book a proper removal (such as Remove Hard Gel) instead of picking off enhancements.',
  },
];

/**
 * ============================================================================
 * 6. INSTAGRAM EDITORIAL GRID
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
 * 8. OWNER SETUP & DEPLOYMENT GUIDE MODAL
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
                  Documentation &amp; Maintenance
                </p>
                <h2
                  id="owner-guide-title"
                  className="mt-1 font-editorial text-2xl font-normal tracking-tight sm:text-3xl"
                >
                  Owner Setup, Customization &amp; Deployment Guide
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
                  1. Web3Forms Connected to {BRAND_CONFIG.contactEmail}
                </h3>
                <p className="mt-1">
                  Your Web3Forms access key is configured in <code className="text-[#D9A1AE]">WEB3FORMS_ACCESS_KEY</code> at the top of <code className="text-[#D9A1AE]">src/App.tsx</code>.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg text-[#F3EEE9]">
                  2. Pushing Updates to GitHub &amp; Vercel
                </h3>
                <pre className="mt-2 overflow-x-auto border border-white/10 bg-[#0A090B] p-4 font-mono text-xs text-[#D9A1AE]">
{`git add .
git commit -m "Route Email, WhatsApp, and Instagram DM submissions"
git push`}
                </pre>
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

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ownerGuideOpen, setOwnerGuideOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-location-artists');

  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    contactMethod: 'Email',
    contactHandle: '',
    preferredService: SERVICES_DATA[0].name,
    preferredDate: '',
    inspirationNotes: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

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

  useEffect(() => {
    document.title = 'The Gleam Nails | Custom Nail Art & Studio in Hetauda';

    const existingFontLink = document.getElementById('gleam-google-fonts');
    if (!existingFontLink) {
      const link = document.createElement('link');
      link.id = 'gleam-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }

    document.body.style.backgroundColor = '#0A090B';
    document.body.style.color = '#F3EEE9';
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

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

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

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
    setSubmitStatus(null);
    scrollToSection('contact');
  };

  const inquirySummaryText = useMemo(() => {
    return [
      `Name: ${bookingForm.customerName.trim() || 'Not provided'}`,
      `Reply Via (${bookingForm.contactMethod}): ${bookingForm.contactHandle.trim() || 'Not provided'}`,
      `Service: ${bookingForm.preferredService}`,
      `Preferred Date / Time: ${bookingForm.preferredDate.trim() || 'Flexible'}`,
      `Studio: Huprachaur, Hetauda-4`,
      `Notes: ${bookingForm.inspirationNotes.trim() || 'Open to artist recommendation'}`,
    ].join('\n');
  }, [bookingForm]);

  const gmailComposeHref = useMemo(() => {
    const subject = `The Gleam Nails Booking — ${bookingForm.preferredService}`;
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: BRAND_CONFIG.contactEmail,
      su: subject,
      body: inquirySummaryText,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  }, [bookingForm.preferredService, inquirySummaryText]);

  const whatsappDirectHref = useMemo(() => {
    const digits = BRAND_CONFIG.whatsappPhoneNumber.replace(/\D/g, '');
    const text = `Hi The Gleam Nails!\n\n${inquirySummaryText}`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }, [inquirySummaryText]);

  const submitButtonLabel = useMemo(() => {
    if (isSendingEmail) return 'Sending to Email...';
    if (bookingForm.contactMethod === 'WhatsApp') {
      return 'Send Booking via WhatsApp';
    }
    if (bookingForm.contactMethod === 'Instagram DM') {
      return 'Copy Message & Open Instagram DM';
    }
    return 'Send Booking Directly to Email';
  }, [bookingForm.contactMethod, isSendingEmail]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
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
          ? 'Please enter your WhatsApp number.'
          : 'Please enter your email address.';
    }
    if (!bookingForm.preferredDate.trim()) {
      errors.preferredDate = 'Please share your preferred date or timeframe.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitStatus(null);

    if (bookingForm.contactMethod === 'WhatsApp') {
      window.open(whatsappDirectHref, '_blank', 'noopener,noreferrer');
      setSubmitStatus({
        type: 'success',
        message: `Opened WhatsApp (${BRAND_CONFIG.phoneDisplay}) with your booking details pre-filled. If a pop-up was blocked, tap the WhatsApp button below.`,
      });
      return;
    }

    if (bookingForm.contactMethod === 'Instagram DM') {
      let copied = false;
      try {
        await navigator.clipboard.writeText(inquirySummaryText);
        copied = true;
      } catch {
        copied = false;
      }
      window.open(BRAND_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
      setSubmitStatus({
        type: 'success',
        message: copied
          ? `Opened ${BRAND_CONFIG.instagramHandle} and copied your booking details to your clipboard—paste (Ctrl+V / paste) into DM to send!`
          : `Opened ${BRAND_CONFIG.instagramHandle}. Copy the details from your form and paste them into Instagram DM to send.`,
      });
      return;
    }

    setIsSendingEmail(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          to: BRAND_CONFIG.contactEmail,
          subject: `New Gleam Nails Inquiry: ${bookingForm.preferredService} from ${bookingForm.customerName.trim()}`,
          from_name: bookingForm.customerName.trim(),
          Name: bookingForm.customerName.trim(),
          Preferred_Contact_Method: bookingForm.contactMethod,
          Client_Contact: bookingForm.contactHandle.trim(),
          Service: bookingForm.preferredService,
          Preferred_Date_Time: bookingForm.preferredDate.trim(),
          Studio_Location: BRAND_CONFIG.studioLocation,
          Notes: bookingForm.inspirationNotes.trim() || 'None',
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send email');
      }

      setSubmitStatus({
        type: 'success',
        message: `Sent directly to ${BRAND_CONFIG.contactEmail}! We will reach out via ${bookingForm.contactMethod} (${bookingForm.contactHandle.trim()}).`,
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Could not send automatically right now. Tap "Open Mail / Gmail App" or "WhatsApp" below to send directly.',
      });
    } finally {
      setIsSendingEmail(false);
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#0A090B] text-[#F3EEE9] antialiased selection:bg-[#581C2B] selection:text-[#F3EEE9]"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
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
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=2000&q=90"
            alt="Dramatic luxury macro portrait of glossy deep burgundy and metallic chrome nail artistry"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A090B] via-[#0A090B]/82 to-[#0A090B]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A090B] via-transparent to-[#0A090B]/60" />
        </motion.div>

        <RoseBloom
          intensity="medium"
          className="left-[-8%] top-[18%] h-[380px] w-[380px] sm:h-[540px] sm:w-[540px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="h-[1px] w-10 bg-[#D9A1AE]/70" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D9A1AE]">
                Huprachaur, Hetauda-4 &bull; {BRAND_CONFIG.instagramHandle}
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
              Home-based nail studio in Huprachaur, Hetauda-4 offering Soft Gel-X,
              hard gel, poly gel, acrylics, 3D nail art, toe extensions, and
              custom handmade press-on nails.
            </motion.p>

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
      <section id="nail-art" className="relative py-24 sm:py-32">
        <RoseBloom className="right-[-10%] top-[12%] h-[420px] w-[420px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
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

          <motion.div
            layout
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, idx) => {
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

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A090B]/95 via-[#0A090B]/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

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
      <section id="services" className="relative bg-[#0E0C10] py-24 sm:py-32">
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
                Contact us or DM us for pricing tailored to your design. {BRAND_CONFIG.durationNote}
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

                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2 text-[#F3EEE9]/85">
                      <span className="uppercase tracking-[0.16em] text-[#F3EEE9]/45">
                        Price
                      </span>
                      <span className="font-medium text-[#D9A1AE]">
                        {service.priceText}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[#F3EEE9]/85">
                      <span className="uppercase tracking-[0.16em] text-[#F3EEE9]/45">
                        Time
                      </span>
                      <span className="text-right text-[#F3EEE9]/75">
                        {service.durationText}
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
          E. BRAND STORY & STUDIO LOCATION
      ===================================================================== */}
      <section id="about" className="relative py-24 sm:py-32">
        <RoseBloom
          intensity="medium"
          className="right-[8%] top-[22%] h-[420px] w-[420px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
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
                  <span>Huprachaur, Hetauda-4</span>
                  <span>@nitisaaa.bjr &bull; @sayami_nickey</span>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                Home-Based Studio &bull; Hetauda
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.1] tracking-tight text-[#F3EEE9] sm:text-5xl lg:text-6xl">
                Made with intention. Finished with a little gleam.
              </h2>

              <div className="mt-8 space-y-5 text-base font-light leading-relaxed text-[#F3EEE9]/80">
                <p>
                  <strong className="font-normal text-[#F3EEE9]">The Gleam Nails</strong> is
                  a home-based nail studio located in <strong className="font-normal text-[#F3EEE9]">Huprachaur, Hetauda-4, Nepal</strong>,
                  offering Soft Gel-X, hard gel, poly gel, acrylic extensions, 3D nail art,
                  toe nail extensions, hard gel removal, and custom handmade press-on nails.
                </p>
                <p>
                  Operated by home-based nail technicians{' '}
                  <span className="text-[#D9A1AE]">@nitisaaa.bjr</span> and{' '}
                  <span className="text-[#D9A1AE]">@sayami_nickey</span>. Appointments and
                  custom handmade press-on orders can be placed via email, WhatsApp,
                  Instagram, or{' '}
                  <a
                    href={BRAND_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-normal text-[#F3EEE9] underline decoration-[#D9A1AE]/60 underline-offset-4 hover:text-[#D9A1AE]"
                  >
                    {BRAND_CONFIG.facebookName}
                  </a>
                  .
                </p>
                <p className="border-l border-[#D9A1AE]/50 pl-4 text-sm italic text-[#F3EEE9]/65">
                  Need pricing or session details? Contact us or DM us—and if a design or
                  removal takes extra time, we gladly give it the care it needs.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={BRAND_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D9A1AE]/70 bg-[#581C2B]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:bg-[#581C2B]"
                >
                  <MapPin className="h-4 w-4 text-[#D9A1AE]" />
                  <span>Open Studio Location on Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={BRAND_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 bg-[#141216] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                >
                  <span>{BRAND_CONFIG.facebookName}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D9A1AE]" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    Hetauda-4
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Huprachaur Studio
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    Press-Ons
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Custom Handmade
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#D9A1AE] sm:text-3xl">
                    DM / Quote
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#F3EEE9]/55">
                    Custom Pricing
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          F. DIRECT BOOKING FORM (EMAIL, WHATSAPP & INSTAGRAM DM)
      ===================================================================== */}
      <section id="contact" className="relative bg-[#0E0C10] py-24 sm:py-32">
        <RoseBloom className="left-[-8%] top-[15%] h-[440px] w-[440px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D9A1AE]">
                  Appointments &amp; Custom Orders
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#F3EEE9] sm:text-5xl">
                  Reserve your next set.
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#F3EEE9]/70">
                  Choose Email to send straight to{' '}
                  <span className="text-[#F3EEE9]">{BRAND_CONFIG.contactEmail}</span>,
                  WhatsApp to open a pre-filled chat, or Instagram DM to copy your
                  details and open {BRAND_CONFIG.instagramHandle}. Contact or DM us
                  for pricing.
                </p>

                <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
                  {[
                    {
                      step: '01',
                      title: 'Pick your service & style.',
                      desc: 'Choose Soft Gel-X, hard gel, poly gel, acrylics, 3D nail art, toe extensions, removal, or custom press-ons.',
                    },
                    {
                      step: '02',
                      title: 'Ask for pricing & timing.',
                      desc: 'Message us for pricing—and note that intricate sets or removals may take extra time so we do them right.',
                    },
                    {
                      step: '03',
                      title: 'Send via Email, WhatsApp, or Instagram.',
                      desc: 'Email sends straight to Gmail, WhatsApp opens with your text ready, and Instagram copies your message so you can paste & DM.',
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

                <div className="mt-10 space-y-2.5 border border-white/10 bg-[#141216] p-5 text-xs">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D9A1AE]">
                    Direct Studio Contact
                  </p>
                  <p className="text-[#F3EEE9]/80">
                    <strong>Location:</strong> {BRAND_CONFIG.studioLocation}
                  </p>
                  <p className="text-[#F3EEE9]/80">
                    <strong>Phone / WhatsApp:</strong> {BRAND_CONFIG.phoneDisplay}
                  </p>
                  <p className="break-all text-[#F3EEE9]/80">
                    <strong>Email:</strong> {BRAND_CONFIG.contactEmail}
                  </p>
                  <p className="text-[#F3EEE9]/80">
                    <strong>Social:</strong>{' '}
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#D9A1AE]/50 underline-offset-4 hover:text-[#D9A1AE]"
                    >
                      {BRAND_CONFIG.instagramHandle}
                    </a>{' '}
                    &bull;{' '}
                    <a
                      href={BRAND_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#D9A1AE]/50 underline-offset-4 hover:text-[#D9A1AE]"
                    >
                      {BRAND_CONFIG.facebookName}
                    </a>
                  </p>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <div className="border border-white/12 bg-[#141216] p-6 sm:p-10">
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="font-editorial text-2xl font-normal text-[#F3EEE9] sm:text-3xl">
                      Book Appointment / Request Quote
                    </h3>
                    <p className="mt-1 text-xs text-[#F3EEE9]/60">
                      Email sends directly to {BRAND_CONFIG.contactEmail}; WhatsApp &amp;
                      Instagram DM open your chosen app. Required fields are marked with *.
                    </p>
                  </div>

                  <form
                    onSubmit={handleBookingSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                          placeholder="Your name"
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                        />
                        {formErrors.customerName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9A1AE]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{formErrors.customerName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contactMethod"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#F3EEE9]/75"
                        >
                          Preferred Reply App *
                        </label>
                        <select
                          id="contactMethod"
                          value={bookingForm.contactMethod}
                          onChange={(e) => {
                            setSubmitStatus(null);
                            setBookingForm({
                              ...bookingForm,
                              contactMethod: e.target.value,
                            });
                          }}
                          className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] focus:border-[#D9A1AE] focus:outline-none"
                        >
                          <option value="Email">Email</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Instagram DM">Instagram DM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                              ? '+977 98XXXXXXXX'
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
                        placeholder="e.g., This weekend afternoon, or custom press-on order"
                        className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                      />
                      {formErrors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D9A1AE]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{formErrors.preferredDate}</span>
                        </p>
                      )}
                    </div>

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
                        placeholder="Share preferred length, shape, 3D art idea, toe extensions, or hard gel removal notes..."
                        className="mt-2 w-full border border-white/15 bg-[#0A090B] px-4 py-3 text-sm text-[#F3EEE9] placeholder:text-[#F3EEE9]/30 focus:border-[#D9A1AE] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSendingEmail}
                      className="w-full border border-[#D9A1AE]/75 bg-[#581C2B] py-4 text-xs uppercase tracking-[0.24em] text-[#F3EEE9] transition-all duration-300 hover:border-[#F3EEE9] hover:bg-[#6D2336] disabled:opacity-60"
                    >
                      {submitButtonLabel}
                    </button>
                  </form>

                  {submitStatus && (
                    <div
                      className={`mt-6 flex items-start gap-3 border p-4 text-xs leading-relaxed ${
                        submitStatus.type === 'success'
                          ? 'border-[#D9A1AE]/60 bg-[#581C2B]/25 text-[#F3EEE9]'
                          : 'border-red-400/50 bg-red-950/30 text-[#F3EEE9]'
                      }`}
                    >
                      {submitStatus.type === 'success' ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A1AE]" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A1AE]" />
                      )}
                      <span>{submitStatus.message}</span>
                    </div>
                  )}

                  {/* Gmail Compose, WhatsApp, Instagram & Facebook Redirects */}
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#D9A1AE]">
                      Or Open Directly in Your App
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={gmailComposeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#0A090B] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                      >
                        <Mail className="h-4 w-4 text-[#D9A1AE]" />
                        <span>Open Mail / Gmail App</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#D9A1AE]" />
                      </a>

                      <a
                        href={whatsappDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[#D9A1AE]/70 bg-[#581C2B] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:bg-[#6D2336]"
                      >
                        <MessageSquare className="h-4 w-4 text-[#D9A1AE]" />
                        <span>WhatsApp ({BRAND_CONFIG.phoneDisplay})</span>
                      </a>

                      <a
                        href={BRAND_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#0A090B] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                      >
                        <Instagram className="h-4 w-4 text-[#D9A1AE]" />
                        <span>DM on Instagram</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={BRAND_CONFIG.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#0A090B] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9] transition hover:border-[#D9A1AE]"
                      >
                        <span>{BRAND_CONFIG.facebookName}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#D9A1AE]" />
                      </a>
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      <div className="luxury-divider h-[1px] w-full" />

      {/* =====================================================================
          G. TESTIMONIALS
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
                Real Messages from Clients
              </p>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          I. FREQUENTLY ASKED QUESTIONS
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
            <div className="md:col-span-5">
              <p className="font-editorial text-2xl tracking-[0.24em] text-[#F3EEE9]">
                {BRAND_CONFIG.name}
              </p>
              <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#F3EEE9]/65">
                {BRAND_CONFIG.tagline} Home-based nail studio in Huprachaur,
                Hetauda-4 offering Soft Gel-X, hard gel, poly gel, acrylics, 3D
                art, toe extensions, removal &amp; custom press-ons.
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
                  href={BRAND_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9]/80 transition hover:border-[#D9A1AE] hover:text-[#F3EEE9]"
                >
                  <MapPin className="h-4 w-4 text-[#D9A1AE]" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={BRAND_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EEE9]/80 transition hover:border-[#D9A1AE] hover:text-[#F3EEE9]"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D9A1AE]" />
                </a>
              </div>
            </div>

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

            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9A1AE]">
                Studio &amp; Inquiries
              </p>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#F3EEE9]/65">
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Location
                  </span>
                  <a
                    href={BRAND_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3EEE9]/85 underline decoration-[#D9A1AE]/50 underline-offset-4 hover:text-[#D9A1AE]"
                  >
                    {BRAND_CONFIG.studioLocation}
                  </a>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3EEE9]/85 hover:text-[#D9A1AE]"
                  >
                    {BRAND_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Work Email
                  </span>
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[#F3EEE9]/85 hover:text-[#D9A1AE]"
                  >
                    {BRAND_CONFIG.contactEmail}
                  </a>
                </li>
                <li>
                  <span className="block uppercase tracking-[0.18em] text-[#F3EEE9]/40">
                    Artists &amp; Socials
                  </span>
                  <span>
                    {BRAND_CONFIG.artists.join(' & ')} &bull;{' '}
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#D9A1AE]/40 underline-offset-2 hover:text-[#D9A1AE]"
                    >
                      {BRAND_CONFIG.instagramHandle}
                    </a>{' '}
                    &bull;{' '}
                    <a
                      href={BRAND_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#D9A1AE]/40 underline-offset-2 hover:text-[#D9A1AE]"
                    >
                      {BRAND_CONFIG.facebookName}
                    </a>
                  </span>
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
              <div className="relative bg-[#0A090B] lg:col-span-7">
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.alt}
                  className="max-h-[60vh] w-full object-cover lg:h-[74vh] lg:max-h-none"
                />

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

      <OwnerGuideModal
        isOpen={ownerGuideOpen}
        onClose={() => setOwnerGuideOpen(false)}
      />
    </div>
  );
}

export default App;