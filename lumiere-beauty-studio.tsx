import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  Clock,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Menu,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Star,
  Crown,
  Search,
  CheckCircle2,
} from 'lucide-react';

// ============================================================================
// 1. LOCALIZED CONTENT & REALISTIC NEIGHBORHOOD SALON PHOTOGRAPHY (TIRUNELVELI)
// ============================================================================

const PALETTE = {
  porcelain: '#F8F6F2',
  sand: '#E9DFD3',
  rose: '#C79A9A',
  cocoa: '#59483F',
  espresso: '#29231F',
  champagne: '#D7C2A3',
};

// Realistic, approachable, mid-tier / starter neighborhood beauty salon imagery
const IMAGES = {
  heroMain: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
  heroInset: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
  studioInterior1: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80',
  haircut: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80',
  hairSpa: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80',
  hairColor: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=80',
  facial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80',
  cleanup: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=80',
  bridalTraditional: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  bridalEngagement: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
  bridalReception: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
  manicure: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80',
  pedicure: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=1000&q=80',
  nailArt: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=80',
  waxingCare: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1000&q=80',
  threadingBrows: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80',
  team1: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
  team2: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
  team3: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
  team4: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
};

const SERVICES_DATA = [
  // HAIR CARE
  {
    id: 'haircut-styling',
    category: 'Hair Care',
    name: 'Precision Haircut & Everyday Styling',
    shortDesc: 'Layer, feather, U-cut, or neat trim with nourishing wash and gentle blow-dry finish.',
    price: '₹450 – ₹950',
    duration: '45 – 60 Mins',
    image: IMAGES.haircut,
    secondaryImage: IMAGES.hairSpa,
    intro: 'Tailored haircuts designed around your face shape, hair thickness, and daily routine—whether you prefer easy wash-and-go layers or soft blow-dried volume.',
    benefits: [
      'Face-framing layers, feather cut, U-cut, or split-end trim',
      'Includes gentle shampoo wash and conditioning rinse',
      'Heat-protected blow-dry styling for a neat salon finish',
      'Easy home-maintenance tips for Tirunelveli weather',
    ],
    process: [
      { step: '01', title: 'Length & Style Check', desc: 'Confirming exact inches to trim and preferred shape.' },
      { step: '02', title: 'Cleansing Wash', desc: 'Mild shampoo and moisturizing conditioner.' },
      { step: '03', title: 'Sectioned Cut', desc: 'Clean, balanced cutting for natural movement.' },
      { step: '04', title: 'Blow-Dry Finish', desc: 'Smooth everyday styling with light serum.' },
    ],
    faqs: [
      { q: 'Will you trim only the length I ask for?', a: 'Yes, we always confirm the exact length with you before making the first cut.' },
    ],
  },
  {
    id: 'hair-spa',
    category: 'Hair Care',
    name: 'Nourishing Cream Hair Spa',
    shortDesc: 'Hydrating hair mask, gentle head massage, and warm steam to soften dry, frizzy, or sun-exposed hair.',
    price: '₹950 – ₹1,650',
    duration: '60 Mins',
    image: IMAGES.hairSpa,
    secondaryImage: IMAGES.haircut,
    intro: 'Our most-loved weekend relaxation ritual in Tirunelveli. Designed to restore softness and shine to hair affected by hard water, dust, or daily sun exposure.',
    benefits: [
      'Deeply conditions dry ends and reduces surface frizz',
      'Includes a relaxing 15-minute head, neck, and shoulder massage',
      'Gentle steam helps nourishing cream absorb evenly',
      'Leaves hair soft, manageable, and fresh',
    ],
    process: [
      { step: '01', title: 'Scalp & Hair Check', desc: 'Choosing a moisture or anti-frizz cream mask suited to your hair.' },
      { step: '02', title: 'Cleansing Wash', desc: 'Removing oil and dust buildup gently.' },
      { step: '03', title: 'Cream Application & Massage', desc: 'Strand-by-strand massage followed by 10 minutes of warm steam.' },
      { step: '04', title: 'Cool Rinse & Blast Dry', desc: 'Rinsing clean and drying gently.' },
    ],
    faqs: [
      { q: 'How long does the softness last?', a: 'Usually 2 to 3 weeks with regular mild shampoo care.' },
    ],
  },
  {
    id: 'hair-smoothening',
    category: 'Hair Care',
    name: 'Silk Hair Smoothening',
    shortDesc: 'Frizz-free, sleek, easy-to-comb hair transformation for medium and long hair lengths.',
    price: '₹3,500 – ₹6,500',
    duration: '180 – 240 Mins',
    image: IMAGES.heroMain,
    secondaryImage: IMAGES.hairSpa,
    intro: 'Ideal for women looking to cut down daily straightening and frizz-control time while keeping hair neat and glossy.',
    benefits: [
      'Makes thick, wavy, or frizzy hair smooth and easy to manage',
      'Holds up well in warm and humid weather',
      'Strand-checked temperature for careful application',
      'Includes clear post-care guidance',
    ],
    process: [
      { step: '01', title: 'Hair Length & Strand Check', desc: 'Confirming final quote based on shoulder, mid-back, or waist length.' },
      { step: '02', title: 'Smoothening Cream Application', desc: 'Careful section-by-section application.' },
      { step: '03', title: 'Controlled Ironing', desc: 'Fine-section sealing for sleek alignment.' },
      { step: '04', title: 'Neutralizer & Mask Finish', desc: 'Locking in smoothness and softness.' },
    ],
    faqs: [
      { q: 'Why is there a price range?', a: 'Indicative prices depend on hair length and volume; we confirm the exact amount before starting.' },
    ],
  },
  {
    id: 'hair-coloring',
    category: 'Hair Care',
    name: 'Root Touch-Up, Global Color & Highlights',
    shortDesc: 'Natural-looking grey coverage, warm brown global shades, and subtle face-framing highlights.',
    price: '₹1,200 – ₹4,500',
    duration: '90 – 150 Mins',
    image: IMAGES.hairColor,
    secondaryImage: IMAGES.studioInterior1,
    intro: 'Whether you need neat root touch-up coverage or soft caramel and espresso brown highlights, we offer ammonia-free and classic shade options.',
    benefits: [
      'Ammonia-free gentle hair color options available',
      'Warm brown, burgundy, and chestnut shades suited to Indian skin tones',
      'Clean hairline protection and soothing after-color wash',
      'Quick root touch-up appointments for working women',
    ],
    process: [
      { step: '01', title: 'Shade Card Selection', desc: 'Choosing your preferred tone under natural studio lighting.' },
      { step: '02', title: 'Patch Test & Barrier Cream', desc: 'Ensuring comfort and clean skin protection.' },
      { step: '03', title: 'Even Color Application', desc: 'Root-to-tip coverage or foil highlight placement.' },
      { step: '04', title: 'Color-Safe Wash & Dry', desc: 'Sealing shine with color-protect conditioner.' },
    ],
    faqs: [
      { q: 'Do you have ammonia-free hair color?', a: 'Yes, ammonia-free options are available for both root touch-ups and global shades.' },
    ],
  },

  // SKIN CARE
  {
    id: 'facial-treatments',
    category: 'Skin Care',
    name: 'Glow & Hydration Ritual Facial',
    shortDesc: 'Relaxing multi-step facial with gentle scrub, steam, relaxing face massage, and hydrating pack.',
    price: '₹1,100 – ₹2,400',
    duration: '60 – 75 Mins',
    image: IMAGES.facial,
    secondaryImage: IMAGES.cleanup,
    intro: 'A soothing, non-harsh cosmetic facial tailored for dry, combination, or oily skin—ideal before weddings, festivals, or monthly self-care.',
    benefits: [
      'Refreshes dull, tired-looking skin for a natural healthy glow',
      'Includes 15–20 minutes of calming facial & neck massage',
      'Gentle exfoliation without harsh irritation',
      'Suitable for women of all ages',
    ],
    process: [
      { step: '01', title: 'Cleansing & Skin Check', desc: 'Removing makeup, sunscreen, and daily dust.' },
      { step: '02', title: 'Mild Scrub & Warm Steam', desc: 'Softening surface dullness and T-zone pores.' },
      { step: '03', title: 'Relaxing Cream Massage', desc: 'Upward strokes to relieve facial tension.' },
      { step: '04', title: 'Soothing Mask & Sunscreen', desc: 'Locking in hydration and protecting skin.' },
    ],
    faqs: [
      { q: 'Do you promise medical skin cures?', a: 'No. Our facials are cosmetic beauty and relaxation services designed to cleanse, hydrate, and refresh healthy skin.' },
    ],
  },
  {
    id: 'skin-cleanup',
    category: 'Skin Care',
    name: 'Fresh Skin Cleanup & De-Tan',
    shortDesc: 'Quick 35–40 minute pore-cleansing and sun-tan brightening session for college students & working women.',
    price: '₹550 – ₹950',
    duration: '40 Mins',
    image: IMAGES.cleanup,
    secondaryImage: IMAGES.facial,
    intro: 'A pocket-friendly, time-saving skin refresh tailored for Tirunelveli’s sunny weather—perfect for clearing daily pollution and mild sun tan.',
    benefits: [
      'Clears surface oil, dust, and mild blackheads gently',
      'Non-bleaching fruit & botanical de-tan pack available',
      'Fits comfortably into a lunch break or evening errand',
      'Budget-friendly monthly skincare upkeep',
    ],
    process: [
      { step: '01', title: 'Deep Face Wash', desc: 'Gentle cleansing milk and gel wash.' },
      { step: '02', title: 'Exfoliation & Steam', desc: 'Light scrub and gentle steam.' },
      { step: '03', title: 'De-Tan / Cooling Pack', desc: '15-minute soothing pack for face and neck.' },
      { step: '04', title: 'Moisturizer & SPF', desc: 'Clean, non-greasy finish.' },
    ],
    faqs: [
      { q: 'How often can I do a cleanup?', a: 'Once every 3 to 4 weeks helps keep skin feeling fresh and clean.' },
    ],
  },
  {
    id: 'bridal-skin-prep',
    category: 'Skin Care',
    name: 'Pre-Bridal Glow & Neck/Back Care',
    shortDesc: 'Pre-wedding facial, gentle de-tan for face, neck, and arms, and hydrating mask for smooth makeup prep.',
    price: '₹1,800 – ₹3,200',
    duration: '80 Mins',
    image: IMAGES.facial,
    secondaryImage: IMAGES.bridalTraditional,
    intro: 'Healthy, well-moisturized skin helps wedding makeup sit smoothly all day. This session covers face, neck, shoulders, and upper blouse-line.',
    benefits: [
      'Prepares skin cleanly for Muhurtham & Reception makeup',
      'Includes neck, upper back, and arms brightening pack',
      'Calming formulas chosen to avoid pre-wedding sensitivity',
      'Peaceful, unhurried care',
    ],
    process: [
      { step: '01', title: 'Wedding Date Check', desc: 'Scheduling safely 4–5 days before your ceremony.' },
      { step: '02', title: 'Face & Upper-Body Cleanse', desc: 'Gentle polishing for even skin texture.' },
      { step: '03', title: 'Hydrating Massage & Mask', desc: 'Boosting moisture and softness.' },
      { step: '04', title: 'Protective Finish', desc: 'Soothing serum and sunscreen.' },
    ],
    faqs: [
      { q: 'When should a bride take her last facial before the wedding?', a: 'At least 4 to 5 days before the wedding so skin stays calm and rested.' },
    ],
  },

  // BRIDAL BEAUTY
  {
    id: 'bridal-makeup',
    category: 'Bridal Beauty',
    name: 'Traditional Muhurtham Bridal Makeup',
    shortDesc: 'Sweat-resistant HD bridal makeup, Kanjeevaram silk saree draping, and traditional floral hairstyling.',
    price: '₹10,500 – ₹18,500',
    duration: '150 – 180 Mins',
    image: IMAGES.bridalTraditional,
    secondaryImage: IMAGES.bridalEngagement,
    intro: 'Thoughtfully crafted bridal makeup for Tirunelveli weddings—blending natural-looking, long-lasting skin coverage with neat Kanjeevaram saree pleats and traditional mallipoo hairstyling.',
    benefits: [
      'Breathable, camera-friendly HD finish suited to warm wedding halls',
      'Includes silk saree draping, jewelry pinning & hairstyling',
      'Traditional jadai, floral bun, or soft waves',
      'Pre-event look discussion included',
    ],
    process: [
      { step: '01', title: 'Saree & Jewelry Coordination', desc: 'Matching lip, eye, and bindi tones to your wedding silk.' },
      { step: '02', title: 'Skin Prep & HD Base', desc: 'Hydrating primer and natural-looking coverage.' },
      { step: '03', title: 'Eye & Lip Detailing', desc: 'Defined eyes, lashes, and long-wear lip color.' },
      { step: '04', title: 'Hairstyling & Saree Drape', desc: 'Secure pinning so you feel comfortable throughout rituals.' },
    ],
    faqs: [
      { q: 'Is saree draping included in bridal makeup?', a: 'Yes, neat silk saree draping and basic hairstyling are included.' },
    ],
  },
  {
    id: 'engagement-makeup',
    category: 'Bridal Beauty',
    name: 'Engagement & Nischayathartham Makeup',
    shortDesc: 'Soft, fresh, natural-glow makeup and floral hairstyling for daytime or evening engagement ceremonies.',
    price: '₹5,500 – ₹9,500',
    duration: '120 Mins',
    image: IMAGES.bridalEngagement,
    secondaryImage: IMAGES.bridalTraditional,
    intro: 'A graceful, understated look that enhances your natural features in both daylight photos and indoor stage lighting.',
    benefits: [
      'Lightweight, comfortable base without heavy cakey layers',
      'Soft curls, half-up floral style, or classic bun',
      'Includes saree or lehenga draping',
      'False lashes included',
    ],
    process: [
      { step: '01', title: 'Outfit & Shade Sync', desc: 'Selecting soft rose, peach, or bronze tones.' },
      { step: '02', title: 'Fresh Dewy Skin Finish', desc: 'Even skin tone with gentle blush.' },
      { step: '03', title: 'Hairstyle & Tikka Setting', desc: 'Neat, secure hair and ornament placement.' },
      { step: '04', title: 'Setting Spray Lock', desc: 'Long-lasting freshness.' },
    ],
    faqs: [
      { q: 'Can family members also book party makeup?', a: 'Yes! Bridesmaid and family guest makeup slots can be booked alongside.' },
    ],
  },
  {
    id: 'reception-makeup',
    category: 'Bridal Beauty',
    name: 'Evening Reception & Party Glam',
    shortDesc: 'Elegant evening makeup with shimmer eyes, defined lashes, and structured hairstyling.',
    price: '₹7,500 – ₹12,500',
    duration: '135 Mins',
    image: IMAGES.bridalReception,
    secondaryImage: IMAGES.bridalEngagement,
    intro: 'Designed for evening wedding receptions, pairing smooth flash-friendly complexion makeup with glamorous curls or sleek updos.',
    benefits: [
      'Flash-friendly HD products for stage photography',
      'Customizable soft smokey or rose-gold eye makeup',
      'Includes reception saree or gown draping',
      'Transfer-resistant lip finish',
    ],
    process: [
      { step: '01', title: 'Evening Look Planning', desc: 'Coordinating with pastel lehengas, gowns, or designer silks.' },
      { step: '02', title: 'Smooth HD Base', desc: 'Soft sculpting and luminous highlight.' },
      { step: '03', title: 'Eye & Lash Artistry', desc: 'Dimensional shimmer and wispy lashes.' },
      { step: '04', title: 'Hairstyling & Drape', desc: 'Polished finish from every angle.' },
    ],
    faqs: [
      { q: 'How early should I enquire for wedding dates?', a: 'Enquiring 1 to 3 months in advance helps secure your preferred morning or evening slot.' },
    ],
  },

  // NAIL CARE
  {
    id: 'manicure',
    category: 'Nail Care',
    name: 'Classic & Spa Manicure',
    shortDesc: 'Nail shaping, cuticle care, gentle hand scrub, moisturizing massage, and neat nail polish.',
    price: '₹450 – ₹850',
    duration: '40 Mins',
    image: IMAGES.manicure,
    secondaryImage: IMAGES.nailArt,
    intro: 'Keep hands neat and soft with our hygienic manicure service—great for everyday polish or pre-event grooming.',
    benefits: [
      'Clean nail filing, shaping, and cuticle care',
      'Relaxing hand massage with nourishing cream',
      'Wide selection of nude, rose, and festive nail colors',
      'Sanitized tools for every guest',
    ],
    process: [
      { step: '01', title: 'Shape & Warm Soak', desc: 'Filing nails to your preferred shape.' },
      { step: '02', title: 'Cuticle Tidy', desc: 'Gentle, hygienic cuticle care.' },
      { step: '03', title: 'Scrub & Hand Massage', desc: 'Softening dry skin on hands and fingers.' },
      { step: '04', title: 'Base & Color Coat', desc: 'Clean, glossy nail polish finish.' },
    ],
    faqs: [
      { q: 'Are nail tools sanitized?', a: 'Yes, all metal tools are thoroughly sanitized between every guest.' },
    ],
  },
  {
    id: 'pedicure',
    category: 'Nail Care',
    name: 'Relaxing Spa Pedicure',
    shortDesc: 'Warm aromatic foot soak, heel smoothing, foot scrub, calf massage, and nail polish.',
    price: '₹600 – ₹1,100',
    duration: '50 Mins',
    image: IMAGES.pedicure,
    secondaryImage: IMAGES.manicure,
    intro: 'Relieve tired feet and smooth dry heels with our soothing warm-water pedicure ritual.',
    benefits: [
      'Softens rough heels and dry soles',
      'Calming foot and lower-leg massage',
      'Clean, hygienic pedicure setup',
      'Neatly trimmed and polished toenails',
    ],
    process: [
      { step: '01', title: 'Warm Herbal Soak', desc: 'Soothing foot bath to relax tired feet.' },
      { step: '02', title: 'Nail & Heel Care', desc: 'Gentle filing and heel buffing.' },
      { step: '03', title: 'Foot Scrub & Massage', desc: 'Moisturizing massage from ankle to toe.' },
      { step: '04', title: 'Polish Finish', desc: 'Clean, glossy toenail polish.' },
    ],
    faqs: [
      { q: 'Can I book manicure and pedicure together?', a: 'Yes, booking both together takes around 80 minutes.' },
    ],
  },
  {
    id: 'nail-art',
    category: 'Nail Care',
    name: 'Gel Polish & Simple Nail Art',
    shortDesc: 'Long-lasting chip-free gel nail color, French tips, shimmer accents, and bridal nail designs.',
    price: '₹950 – ₹2,200',
    duration: '60 – 90 Mins',
    image: IMAGES.nailArt,
    secondaryImage: IMAGES.manicure,
    intro: 'Enjoy 2 to 3 weeks of glossy, chip-free color with LED-cured gel polish and tasteful nail art.',
    benefits: [
      'Dries instantly under LED lamp with zero smudging',
      'Lasts up to 2–3 weeks without chipping',
      'Clean French tips, pastel shades, and bridal gold accents',
      'Gentle gel removal service available',
    ],
    process: [
      { step: '01', title: 'Shade & Design Pick', desc: 'Selecting solid gel shades or simple accent art.' },
      { step: '02', title: 'Nail Prep & Buff', desc: 'Prepping the nail plate gently.' },
      { step: '03', title: 'Gel Coats & LED Cure', desc: 'Applying base, color, art, and glossy topcoat.' },
      { step: '04', title: 'Cuticle Oil Finish', desc: 'Nourishing oil around every nail.' },
    ],
    faqs: [
      { q: 'How long does gel polish last?', a: 'Typically 2 to 3 weeks depending on daily handwork.' },
    ],
  },

  // BODY CARE
  {
    id: 'threading',
    category: 'Body Care',
    name: 'Eyebrow Threading & Face Grooming',
    shortDesc: 'Neat eyebrow shaping, upper lip, chin, and forehead threading using fresh organic cotton thread.',
    price: '₹60 – ₹250',
    duration: '15 – 20 Mins',
    image: IMAGES.threadingBrows,
    secondaryImage: IMAGES.cleanup,
    intro: 'Quick, gentle, and accurate eyebrow shaping tailored to your natural arch—walk-in friendly and budget-friendly.',
    benefits: [
      'Natural-looking arch balanced to your eye shape',
      'Fresh cotton thread used for every guest',
      'Soothing aloe & rose gel applied afterward',
      'Quick 15-minute visit',
    ],
    process: [
      { step: '01', title: 'Arch Check', desc: 'Confirming whether you prefer a fuller or sharper arch.' },
      { step: '02', title: 'Gentle Threading', desc: 'Swift, careful hair removal.' },
      { step: '03', title: 'Brush & Trim', desc: 'Tidying long brow hairs neatly.' },
      { step: '04', title: 'Cooling Gel', desc: 'Calming skin immediately.' },
    ],
    faqs: [
      { q: 'Do I need an appointment for threading?', a: 'You can walk in anytime during demo studio hours.' },
    ],
  },
  {
    id: 'waxing',
    category: 'Body Care',
    name: 'Cream & Rica Gentle Waxing',
    shortDesc: 'Hygienic arms, legs, and underarms waxing using skin-friendly cream and liposoluble waxes.',
    price: '₹250 – ₹1,500',
    duration: '25 – 60 Mins',
    image: IMAGES.waxingCare,
    secondaryImage: IMAGES.studioInterior1,
    intro: 'Clean, private, and comfortable waxing rooms using disposable sheets, single-use wooden spatulas, and soothing post-wax oil.',
    benefits: [
      'Gentle Rica and honey-cream wax options for sensitive skin',
      'Strict single-use spatula and strip hygiene',
      'Soothing post-wax aloe or azulene oil massage',
      'Private, comfortable treatment room',
    ],
    process: [
      { step: '01', title: 'Skin Prep', desc: 'Cleansing skin gently before waxing.' },
      { step: '02', title: 'Smooth Application', desc: 'Applying warm wax evenly with disposable spatulas.' },
      { step: '03', title: 'Quick Removal', desc: 'Clean, comfortable hair removal.' },
      { step: '04', title: 'Soothing Oil Finish', desc: 'Calming and moisturizing freshly waxed skin.' },
    ],
    faqs: [
      { q: 'Is Rica wax gentler than regular wax?', a: 'Yes, Rica wax grips hair gently and leaves skin soft with less redness.' },
    ],
  },
];

const PACKAGES_DATA = [
  {
    id: 'pkg-bridal-complete',
    category: 'Bridal Beauty Packages',
    badge: 'Complete Wedding Package',
    name: 'Tirunelveli Complete Bridal Package',
    subtitle: 'Pre-bridal skin & hair prep + Muhurtham & Reception makeup',
    price: '₹24,500',
    note: 'Indicative sample package • Customizable to your wedding events',
    duration: '2 Prep Visits + 2 Event Days',
    includes: [
      '1x Pre-Bridal Glow & Neck/Back Facial (5 days prior)',
      '1x Nourishing Cream Hair Spa + Split-End Trim',
      '1x Full Arms & Legs Rica Waxing + Eyebrow Threading',
      'Classic Manicure & Relaxing Spa Pedicure',
      'Muhurtham HD Bridal Makeup, Silk Saree Draping & Floral Hairstyling',
      'Evening Reception Makeup & Hairstyling',
    ],
    featured: true,
  },
  {
    id: 'pkg-bridal-essential',
    category: 'Bridal Beauty Packages',
    badge: 'Essential Bridal Edit',
    name: 'Muhurtham Essential Bridal Combo',
    subtitle: 'Pre-wedding facial, grooming & wedding day bridal artistry',
    price: '₹15,500',
    note: 'Indicative sample package • Ideal for single-day ceremonies',
    duration: '1 Prep Visit + Wedding Day',
    includes: [
      '1x Glow & Hydration Ritual Facial + Eyebrow Threading',
      'Classic Manicure & Pedicure',
      'Muhurtham Bridal Makeup, Saree Draping & Hair Styling',
      'Complimentary Lash & Floral Pinning',
    ],
    featured: false,
  },
  {
    id: 'pkg-wedding-guest',
    category: 'Special Occasion Packages',
    badge: 'Bridesmaids & Family',
    name: 'Wedding Guest & Saree Draping Combo',
    subtitle: 'For sisters, mothers, and guests attending weddings in Tirunelveli',
    price: '₹3,200',
    note: 'Indicative per-person sample rate',
    duration: '90 – 120 Mins',
    includes: [
      'Fresh Party / Festive Makeup with Lashes',
      'Hairstyling (Curls, Braid, or Traditional Bun)',
      'Neat Silk Saree or Lehenga Draping',
    ],
    featured: false,
  },
  {
    id: 'pkg-hair-skin-combo',
    category: 'Hair & Skin Care Combos',
    badge: 'Popular Weekend Combo',
    name: 'Facial & Hair Spa Glow Combo',
    subtitle: 'Combine our signature facial with a relaxing hair spa at a combo price',
    price: '₹1,850',
    note: 'Indicative sample combo • Save vs individual bookings',
    duration: '120 Mins',
    includes: [
      'Glow & Hydration Ritual Facial (60 Mins)',
      'Nourishing Cream Hair Spa (60 Mins)',
      'Complimentary Eyebrow & Upper-Lip Threading',
    ],
    featured: false,
  },
  {
    id: 'pkg-monthly-care',
    category: 'Monthly Maintenance Packages',
    badge: 'Monthly Care Pass',
    name: 'Everyday Women’s Monthly Maintenance',
    subtitle: 'Complete monthly grooming for working women & homemakers in Tirunelveli',
    price: '₹1,650 / month',
    note: 'Indicative sample monthly bundle',
    duration: '90 – 110 Mins',
    includes: [
      'Fresh Skin Cleanup & De-Tan',
      'Full Arms, Underarms & Half Legs Waxing',
      'Eyebrow & Upper-Lip Threading',
      'Classic Manicure OR Spa Pedicure',
    ],
    featured: false,
  },
  {
    id: 'pkg-student-refresh',
    category: 'Hair & Skin Care Combos',
    badge: 'Student & Festive Pick',
    name: 'College & Festive Fresh Edit',
    subtitle: 'Budget-friendly haircut, cleanup, and brow shaping before college fests or outings',
    price: '₹999',
    note: 'Indicative sample combo',
    duration: '75 Mins',
    includes: [
      'Haircut & Everyday Blow-Dry Styling',
      'Fresh Skin Cleanup (Face & Neck)',
      'Eyebrow Threading',
    ],
    featured: false,
  },
];

const TEAM_DATA = [
  {
    id: 'spec-ananya',
    name: 'Ananya Sundaram',
    role: 'Lead Bridal & Makeup Artist',
    badge: 'Demo Profile',
    experience: '7+ Years (Demo Experience)',
    specialization: 'Traditional Muhurtham Bridal Makeup, Kanjeevaram Saree Draping & Floral Hairstyling',
    bio: 'Focuses on natural, sweat-resistant bridal makeup that looks graceful in person and photographs cleanly without feeling heavy.',
    image: IMAGES.team1,
  },
  {
    id: 'spec-meera',
    name: 'Meera Karthikeyan',
    role: 'Senior Hair Stylist & Colorist',
    badge: 'Demo Profile',
    experience: '6+ Years (Demo Experience)',
    specialization: 'Layer & Feather Haircuts, Cream Hair Spa, Silk Smoothening & Root Touch-Ups',
    bio: 'Listens carefully to your length preferences and recommends easy-to-maintain cuts and frizz-control rituals.',
    image: IMAGES.team2,
  },
  {
    id: 'spec-kavya',
    name: 'Kavya Raghavan',
    role: 'Skincare & Facial Specialist',
    badge: 'Demo Profile',
    experience: '5+ Years (Demo Experience)',
    specialization: 'Glow Facials, Botanical Cleanups, Pre-Bridal Skin Prep & Gentle Waxing',
    bio: 'Known for soothing facial massages and gentle skincare routines tailored to sensitive and sun-exposed skin.',
    image: IMAGES.team3,
  },
  {
    id: 'spec-divya',
    name: 'Divya Narayanan',
    role: 'Nail Care & Grooming Therapist',
    badge: 'Demo Profile',
    experience: '4+ Years (Demo Experience)',
    specialization: 'Spa Manicures, Relaxing Pedicures, Gel Polish & Gentle Grooming',
    bio: 'Dedicated to clean hygiene practices, neat nail shaping, and calming hand and foot care sessions.',
    image: IMAGES.team4,
  },
];

const EXPERIENCE_CATEGORIES = [
  {
    id: 'exp-hair',
    label: 'Hair Styling',
    eyebrow: '01 / HAIR CARE',
    title: 'Everyday Cuts, Hair Spa & Smooth Shine',
    description: 'From neat layer cuts and blow-dry styling to nourishing cream hair spas and silk smoothening suited for Tirunelveli weather.',
    priceRange: 'Indicative from ₹450',
    image: IMAGES.haircut,
    targetServiceId: 'haircut-styling',
  },
  {
    id: 'exp-skin',
    label: 'Skincare',
    eyebrow: '02 / SKIN & FACIALS',
    title: 'Fresh Cleanups & Hydrating Facials',
    description: 'Gentle botanical cleanups, de-tan care, and relaxing facials that leave your skin refreshed, soft, and glowing.',
    priceRange: 'Indicative from ₹550',
    image: IMAGES.facial,
    targetServiceId: 'facial-treatments',
  },
  {
    id: 'exp-bridal',
    label: 'Bridal Makeup',
    eyebrow: '03 / BRIDAL STUDIO',
    title: 'Graceful Muhurtham & Engagement Looks',
    description: 'Breathable HD bridal makeup, Kanjeevaram silk saree draping, and traditional floral hairstyling for your special day.',
    priceRange: 'Indicative from ₹5,500',
    image: IMAGES.bridalTraditional,
    targetServiceId: 'bridal-makeup',
  },
  {
    id: 'exp-nails',
    label: 'Nail Art',
    eyebrow: '04 / NAIL CARE',
    title: 'Clean Manicures, Pedicures & Gel Polish',
    description: 'Hygienic hand and foot care, chip-free gel nail polish, and tasteful bridal nail accents.',
    priceRange: 'Indicative from ₹450',
    image: IMAGES.manicure,
    targetServiceId: 'manicure',
  },
  {
    id: 'exp-grooming',
    label: 'Body & Grooming',
    eyebrow: '05 / BODY CARE',
    title: 'Gentle Waxing & Eyebrow Threading',
    description: 'Private, hygienic waxing rooms and fresh organic cotton eyebrow threading for everyday neatness.',
    priceRange: 'Indicative from ₹60',
    image: IMAGES.waxingCare,
    targetServiceId: 'waxing',
  },
];

const GALLERY_ITEMS = [
  { id: 'gal-1', category: 'Bridal Makeup', title: 'Traditional Muhurtham Bridal Look', caption: 'Bridal Studio Showcase • Tirunelveli', image: IMAGES.bridalTraditional },
  { id: 'gal-2', category: 'Hair Transformations', title: 'Soft Layers & Blow-Dry Finish', caption: 'Everyday Hair Styling', image: IMAGES.haircut },
  { id: 'gal-3', category: 'Skincare', title: 'Glow & Hydration Facial Ritual', caption: 'Skincare & Relaxation Room', image: IMAGES.facial },
  { id: 'gal-4', category: 'Bridal Makeup', title: 'Engagement Soft-Glow Artistry', caption: 'Daytime Bridal Lookbook', image: IMAGES.bridalEngagement },
  { id: 'gal-5', category: 'Nail Art', title: 'Classic Rose & Gel Nail Care', caption: 'Manicure & Nail Bar', image: IMAGES.manicure },
  { id: 'gal-6', category: 'Salon Interiors', title: 'Welcoming Styling Stations', caption: 'Clean & Comfortable Studio Concept', image: IMAGES.studioInterior1 },
  { id: 'gal-7', category: 'Hair Transformations', title: 'Nourishing Cream Hair Spa', caption: 'Frizz-Control & Shine Care', image: IMAGES.hairSpa },
  { id: 'gal-8', category: 'Bridal Makeup', title: 'Evening Reception Styling', caption: 'Reception & Party Glam', image: IMAGES.bridalReception },
  { id: 'gal-9', category: 'Skincare', title: 'Fresh Skin Cleanup & De-Tan', caption: 'Monthly Skincare Upkeep', image: IMAGES.cleanup },
  { id: 'gal-10', category: 'Nail Art', title: 'Simple Bridal Gel Accents', caption: 'Clean Nail Artistry', image: IMAGES.nailArt },
];

const TESTIMONIALS_DATA = [
  {
    id: 'rev-1',
    name: 'Priya Dharshini',
    location: 'Palayamkottai, Tirunelveli',
    service: 'Bridal Makeup & Pre-Bridal Facial',
    quote: 'My bridal makeup felt so light and comfortable through the entire morning Muhurtham. The saree pleating was neat and stayed in place effortlessly.',
    label: 'Demo Testimonial',
  },
  {
    id: 'rev-2',
    name: 'Shruti Venkatesh',
    location: 'Vannarpettai, Tirunelveli',
    service: 'Haircut & Cream Hair Spa',
    quote: 'Very clean, welcoming women’s salon atmosphere. The stylist trimmed only the exact length I asked for and the hair spa massage was super relaxing.',
    label: 'Demo Testimonial',
  },
  {
    id: 'rev-3',
    name: 'Aishwarya Balaji',
    location: 'Melapalayam, Tirunelveli',
    service: 'Monthly Maintenance Combo',
    quote: 'Love the transparent pricing and gentle Rica waxing. It is so convenient to get cleanup, threading, and pedicure done in one calm visit.',
    label: 'Demo Testimonial',
  },
];

const GENERAL_FAQS = [
  {
    q: 'Where is LUMIÈRE BEAUTY STUDIO located?',
    a: 'LUMIÈRE BEAUTY STUDIO is designed for women living in Tirunelveli, Tamil Nadu, India. Exact street address and landmark details will be updated here once official salon onboarding is complete.',
  },
  {
    q: 'Are the prices listed on the website indicative?',
    a: 'Yes, all prices shown in Indian Rupees (₹) are sample indicative prices to help you plan your visit. Final quotes depend on hair length, density, or customized bridal requests and are always confirmed before starting.',
  },
  {
    q: 'How can I ask about treatment availability?',
    a: 'You can browse all services and sample INR prices directly on this page, or use the Contact & Location section at the bottom to send a quick message.',
  },
  {
    q: 'Is LUMIÈRE BEAUTY STUDIO exclusively for women?',
    a: 'Yes, LUMIÈRE BEAUTY STUDIO is a private, welcoming women-only beauty salon and bridal studio in Tirunelveli.',
  },
];

// ============================================================================
// 2. LIGHTWEIGHT UI COMPONENTS (NO FLOATING CURSOR IMAGES, NO 3D TILT)
// ============================================================================

function useInView(options = { threshold: 0.1 }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el);
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
}

// Smooth, lightweight section reveal heading
const SectionHeading = ({ children, className = '', as: Tag = 'h2' }) => {
  const [ref, isInView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

// Clean, refined button with crisp color, subtle lift & arrow transition
const StudioButton = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#29231F] text-[#F8F6F2] hover:bg-[#59483F]',
    champagne: 'bg-[#D7C2A3] text-[#29231F] hover:bg-[#C79A9A] hover:text-[#29231F]',
    outline:
      'border border-[#29231F]/35 text-[#29231F] bg-transparent hover:bg-[#29231F] hover:text-[#F8F6F2] hover:border-[#29231F]',
    lightOutline:
      'border border-[#F8F6F2]/40 text-[#F8F6F2] bg-transparent hover:bg-[#F8F6F2] hover:text-[#29231F]',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
};

// Interactive FAQ Accordion
const FAQAccordion = ({ items }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="divide-y divide-[#59483F]/20 border-y border-[#59483F]/20">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="py-3.5 sm:py-4">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between gap-3 text-left py-0.5 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg sm:text-xl text-[#29231F] hover:text-[#59483F] transition-colors">
                {item.q}
              </span>
              <span
                className={`w-8 h-8 rounded-full border border-[#59483F]/30 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 bg-[#29231F] text-[#F8F6F2]' : 'text-[#29231F]'
                }`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </button>
            {isOpen && (
              <p className="pt-2.5 text-xs sm:text-sm leading-relaxed text-[#59483F] max-w-3xl">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 3. SINGLE-PAGE MAIN EXPERIENCE (ALL SECTIONS ON ONE SMOOTH SCROLLING PAGE)
// ============================================================================

const SinglePageStudio = ({
  scrollToSection,
  openServiceDetail,
  openBridalPage,
}) => {
  // Interactive Beauty Experience Selector State
  const [selectedExp, setSelectedExp] = useState(EXPERIENCE_CATEGORIES[0]);

  // Services Menu Filter & Search State
  const serviceCategories = ['All', 'Hair Care', 'Skin Care', 'Bridal Beauty', 'Nail Care', 'Body Care'];
  const [activeServiceCat, setActiveServiceCat] = useState('All');
  const [serviceSearch, setServiceSearch] = useState('');

  // Gallery Filter & Lightbox State
  const galleryCategories = ['All', 'Bridal Makeup', 'Hair Transformations', 'Skincare', 'Nail Art', 'Salon Interiors'];
  const [activeGalleryCat, setActiveGalleryCat] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((svc) => {
      const matchCat = activeServiceCat === 'All' || svc.category === activeServiceCat;
      const q = serviceSearch.trim().toLowerCase();
      const matchQuery =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeServiceCat, serviceSearch]);

  const filteredGallery = useMemo(() => {
    if (activeGalleryCat === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeGalleryCat);
  }, [activeGalleryCat]);

  // Keyboard navigation for Gallery Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <div>
      {/* =====================================================================
          SECTION 1: COMPACT HERO (WELCOME TO LUMIÈRE BEAUTY STUDIO, TIRUNELVELI)
         ===================================================================== */}
      <section
        id="home"
        className="py-8 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] border-b border-[#59483F]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E9DFD3] text-[#29231F] text-[11px] tracking-[0.16em] uppercase">
              <Sparkles className="w-3 h-3 text-[#59483F]" />
              <span>Women’s Beauty Studio • Tirunelveli</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.08] text-[#29231F]">
              Beauty Begins With You.
            </h1>

            <p className="text-sm sm:text-base text-[#59483F] max-w-lg leading-relaxed">
              Discover personalized, approachable beauty care at{' '}
              <strong className="font-semibold text-[#29231F]">
                LUMIÈRE BEAUTY STUDIO, Tirunelveli
              </strong>
              . A warm women’s salon for everyday haircuts, soothing facials, bridal makeup, and monthly self-care.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <StudioButton variant="primary" onClick={() => scrollToSection('services')}>
                Explore Treatments
              </StudioButton>
              <StudioButton variant="outline" onClick={() => scrollToSection('packages')}>
                View Packages
              </StudioButton>
            </div>

            {/* Honest Local Highlights */}
            <div className="pt-4 border-t border-[#59483F]/15 grid grid-cols-3 gap-3 max-w-md">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#29231F]">₹60+</p>
                <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-[#59483F]">
                  Indicative Rates
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#29231F]">14 Rituals</p>
                <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-[#59483F]">
                  Hair, Skin & Bridal
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#29231F]">Women Only</p>
                <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-[#59483F]">
                  Clean & Hygienic
                </p>
              </div>
            </div>
          </div>

          {/* Right Compact Studio Photography */}
          <div className="lg:col-span-6">
            <div className="max-w-md sm:max-w-lg mx-auto lg:ml-auto space-y-3">
              <div className="aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-[#E9DFD3] shadow-sm">
                <img
                  src={IMAGES.heroMain}
                  alt="Welcoming hair styling and beauty studio chair at LUMIÈRE BEAUTY STUDIO Tirunelveli"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-[#E9DFD3]/55 border border-[#59483F]/15 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#59483F] font-semibold">
                    Your Beauty, Our Passion
                  </p>
                  <p className="font-serif text-base sm:text-lg text-[#29231F]">
                    Everyday Care & Bridal Studio in Tirunelveli
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="shrink-0 text-[11px] tracking-[0.14em] uppercase font-semibold text-[#29231F] hover:text-[#59483F] underline underline-offset-4 cursor-pointer"
                >
                  Location
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: ABOUT US & STUDIO PHILOSOPHY
         ===================================================================== */}
      <section id="about" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#E9DFD3]/45">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[16/11] sm:aspect-[4/3] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#E9DFD3] shadow-sm">
                <img
                  src={IMAGES.studioInterior1}
                  alt="Clean, approachable beauty salon interior in Tirunelveli"
                  loading="lazy"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#59483F]">
                About Us • Tirunelveli, Tamil Nadu
              </p>
              <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F] leading-tight">
                A Warm, Approachable Beauty Studio Built for Everyday Women.
              </SectionHeading>
              <p className="text-sm sm:text-base text-[#59483F] leading-relaxed">
                LUMIÈRE BEAUTY STUDIO is designed for women living in Tirunelveli—college students looking for a neat trim or cleanup, working women wanting monthly maintenance, and brides preparing for Muhurtham and reception celebrations.
              </p>
              <p className="text-sm sm:text-base text-[#59483F] leading-relaxed">
                We focus on clean hygiene, honest consultations, gentle products suited for South Indian weather, and transparent indicative pricing in Indian Rupees (₹).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#F8F6F2] border border-[#59483F]/15">
                  <h3 className="font-serif text-lg text-[#29231F]">Hygienic Care</h3>
                  <p className="text-xs text-[#59483F] mt-1">
                    Fresh cotton thread, single-use spatulas, and sanitized tools for every guest.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F6F2] border border-[#59483F]/15">
                  <h3 className="font-serif text-lg text-[#29231F]">Beginner Friendly</h3>
                  <p className="text-xs text-[#59483F] mt-1">
                    Clear explanations before every facial, haircut, or waxing session.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F6F2] border border-[#59483F]/15">
                  <h3 className="font-serif text-lg text-[#29231F]">Fair INR Rates</h3>
                  <p className="text-xs text-[#59483F] mt-1">
                    Clear sample pricing in ₹ with student and monthly combo options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE TREATMENT DISCOVERY SELECTOR
         ===================================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C79A9A] font-semibold mb-1">
                Quick Category Preview
              </p>
              <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
                Explore Beauty Categories
              </SectionHeading>
            </div>
            <p className="text-xs sm:text-sm text-[#59483F] max-w-md">
              Tap a category to preview treatments, sample starting prices in ₹, or open the full treatment guide.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {EXPERIENCE_CATEGORIES.map((cat) => {
              const active = selectedExp.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedExp(cat)}
                  className={`px-4 py-2 rounded-full text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    active
                      ? 'bg-[#29231F] text-[#F8F6F2] shadow-sm'
                      : 'bg-[#E9DFD3]/70 text-[#29231F] hover:bg-[#D7C2A3]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Compact Selected Category Showcase Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-4 sm:p-6 rounded-2xl bg-[#E9DFD3]/45 border border-[#59483F]/15">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E9DFD3]">
                <img
                  src={selectedExp.image}
                  alt={`${selectedExp.label} at LUMIÈRE BEAUTY STUDIO Tirunelveli`}
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <span className="inline-block text-[11px] tracking-[0.2em] uppercase text-[#59483F]">
                {selectedExp.eyebrow}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#29231F]">
                {selectedExp.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#59483F] leading-relaxed">
                {selectedExp.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 py-2.5 border-y border-[#59483F]/15">
                <div>
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#59483F]">
                    Sample Starting Price
                  </span>
                  <span className="font-serif text-xl text-[#29231F]">{selectedExp.priceRange}</span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#59483F]">
                    Location
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#29231F]">
                    Tirunelveli, Tamil Nadu
                  </span>
                </div>
              </div>

              <div className="pt-0.5">
                <StudioButton
                  variant="primary"
                  onClick={() => openServiceDetail(selectedExp.targetServiceId)}
                >
                  View Full Details
                </StudioButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: COMPLETE SERVICES MENU (OPENS DEDICATED DETAIL PAGE)
         ===================================================================== */}
      <section id="services" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#E9DFD3]/40">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-2 mb-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C79A9A] font-semibold">
              Services Menu • Beauty Parlour in Tirunelveli
            </p>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
              Hair, Skin, Bridal & Grooming Services
            </SectionHeading>
            <p className="text-xs sm:text-sm text-[#59483F]">
              All prices listed below are indicative sample rates in Indian Rupees (₹). Click{' '}
              <strong>Discover Treatment</strong> to view step-by-step details and FAQs.
            </p>
          </div>

          {/* Filter Pills & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#59483F]/15">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {serviceCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveServiceCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    activeServiceCat === cat
                      ? 'bg-[#29231F] text-[#F8F6F2] shadow-sm'
                      : 'bg-[#F8F6F2] text-[#29231F] hover:bg-[#D7C2A3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search className="w-3.5 h-3.5 text-[#59483F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
                placeholder="Search facial, threading, spa..."
                aria-label="Search salon services"
                className="w-full pl-9 pr-3.5 py-2 rounded-full bg-[#F8F6F2] border border-[#59483F]/20 text-xs sm:text-sm text-[#29231F] placeholder-[#59483F]/60 focus:outline-none focus:border-[#29231F]"
              />
            </div>
          </div>

          {/* Compact Service Cards Grid */}
          {filteredServices.length === 0 ? (
            <div className="text-center py-10 rounded-2xl bg-[#F8F6F2]">
              <p className="font-serif text-xl text-[#29231F]">No matching services found.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveServiceCat('All');
                  setServiceSearch('');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#29231F] text-[#F8F6F2] text-xs tracking-[0.14em] uppercase cursor-pointer"
              >
                Show All Services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredServices.map((svc) => (
                <article
                  key={svc.id}
                  className="rounded-2xl overflow-hidden bg-[#F8F6F2] border border-[#59483F]/15 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    <div
                      onClick={() => openServiceDetail(svc.id)}
                      className="relative aspect-[16/9] overflow-hidden bg-[#E9DFD3] cursor-pointer"
                    >
                      <img
                        src={svc.image}
                        alt={`${svc.name} at LUMIÈRE BEAUTY STUDIO Tirunelveli`}
                        loading="lazy"
                        className="w-full h-full object-cover img-zoom"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#F8F6F2]/95 text-[10px] tracking-[0.14em] uppercase text-[#29231F] font-medium">
                        {svc.category}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5">
                      <h3
                        onClick={() => openServiceDetail(svc.id)}
                        className="font-serif text-xl text-[#29231F] hover:text-[#59483F] transition-colors cursor-pointer"
                      >
                        {svc.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#59483F] leading-relaxed mt-1.5 line-clamp-2">
                        {svc.shortDesc}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#59483F]/15 flex items-center justify-between text-xs">
                        <div>
                          <span className="block text-[10px] uppercase tracking-wider text-[#59483F]/80">
                            Indicative Price
                          </span>
                          <span className="font-serif text-base font-medium text-[#29231F]">
                            {svc.price}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] uppercase tracking-wider text-[#59483F]/80">
                            Duration
                          </span>
                          <span className="font-medium text-[#29231F] inline-flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-[#C79A9A]" />
                            {svc.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                    <button
                      type="button"
                      onClick={() => openServiceDetail(svc.id)}
                      className="w-full py-2 px-3.5 rounded-full border border-[#29231F]/35 text-[#29231F] hover:bg-[#29231F] hover:text-[#F8F6F2] text-[11px] tracking-[0.12em] uppercase font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      Discover Treatment
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: BRIDAL STUDIO PREVIEW (OPENS DEDICATED BRIDAL PAGE)
         ===================================================================== */}
      <section id="bridal" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#29231F] text-[#F8F6F2]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D7C2A3]/15 text-[#D7C2A3] text-[11px] tracking-[0.18em] uppercase">
              <Crown className="w-3.5 h-3.5" />
              <span>Bridal Makeup in Tirunelveli</span>
            </span>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light leading-tight">
              Graceful Bridal Artistry for Muhurtham, Engagement & Reception
            </SectionHeading>
            <p className="text-xs sm:text-sm text-[#F8F6F2]/80 leading-relaxed">
              We specialize in comfortable, sweat-resistant HD bridal makeup paired with neat Kanjeevaram silk saree draping, floral jadai styling, and pre-bridal skin & hair preparation.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1 max-w-sm text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[#D7C2A3] text-[10px] uppercase tracking-wider">Engagement Look</p>
                <p className="font-serif text-lg mt-0.5">₹5,500 – ₹9,500</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[#D7C2A3] text-[10px] uppercase tracking-wider">Muhurtham Bridal</p>
                <p className="font-serif text-lg mt-0.5">₹10,500 – ₹18,500</p>
              </div>
            </div>
            <div className="pt-1">
              <StudioButton variant="champagne" onClick={openBridalPage}>
                Explore Bridal Studio
              </StudioButton>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto lg:max-w-none">
            <div className="aspect-[4/4] rounded-xl overflow-hidden bg-[#59483F]/30">
              <img
                src={IMAGES.bridalTraditional}
                alt="Traditional South Indian bridal makeup and silk saree styling"
                loading="lazy"
                className="w-full h-full object-cover img-zoom"
              />
            </div>
            <div className="aspect-[4/4] rounded-xl overflow-hidden bg-[#59483F]/30 mt-3 sm:mt-4">
              <img
                src={IMAGES.bridalEngagement}
                alt="Engagement and wedding reception makeup in Tirunelveli"
                loading="lazy"
                className="w-full h-full object-cover img-zoom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: GALLERY LOOKBOOK (WITH FULLSCREEN LIGHTBOX)
         ===================================================================== */}
      <section id="gallery" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C79A9A] font-semibold mb-1">
                Studio Lookbook
              </p>
              <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
                Salon & Beauty Gallery
              </SectionHeading>
            </div>
            <p className="text-xs sm:text-sm text-[#59483F]">
              Tap any photo to view full-screen.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveGalleryCat(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                  activeGalleryCat === cat
                    ? 'bg-[#29231F] text-[#F8F6F2] shadow-sm'
                    : 'bg-[#E9DFD3]/70 text-[#29231F] hover:bg-[#D7C2A3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {filteredGallery.map((item, idx) => (
              <figure
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group rounded-xl overflow-hidden bg-[#E9DFD3] border border-[#59483F]/15 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.category}`}
                    loading="lazy"
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <figcaption className="p-2.5 sm:p-3 bg-[#F8F6F2]">
                  <span className="block text-[9px] tracking-[0.15em] uppercase text-[#C79A9A] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-sm sm:text-base text-[#29231F] mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div
            className="fixed inset-0 z-50 bg-[#29231F]/95 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image Preview"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-[#F8F6F2] flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length)
              }
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/15 text-[#F8F6F2] flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-w-2xl text-center">
              <img
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                className="max-h-[68vh] w-auto mx-auto rounded-xl object-contain"
              />
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#D7C2A3] mt-3">
                {filteredGallery[lightboxIndex].category} ({lightboxIndex + 1} / {filteredGallery.length})
              </p>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F8F6F2] mt-1">
                {filteredGallery[lightboxIndex].title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((prev) => (prev + 1) % filteredGallery.length)}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/15 text-[#F8F6F2] flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* =====================================================================
          SECTION 7: OUR TEAM (CLEARLY LABELLED DEMO PROFILES)
         ===================================================================== */}
      <section id="team" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#E9DFD3]/45">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#59483F] mb-1">
              Our Specialists • Fictional Demo Profiles
            </p>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
              Meet Our Beauty Team
            </SectionHeading>
            <p className="text-xs sm:text-sm text-[#59483F] mt-1.5">
              Friendly, trained specialists dedicated to hygienic, unhurried care. (All profiles below are clearly labelled demo profiles.)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TEAM_DATA.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl overflow-hidden bg-[#F8F6F2] border border-[#59483F]/15 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DFD3]">
                    <img
                      src={member.image}
                      alt={`${member.name} (${member.badge})`}
                      loading="lazy"
                      className="w-full h-full object-cover img-zoom"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#29231F]/85 text-[#D7C2A3] text-[9px] tracking-[0.16em] uppercase">
                      {member.badge}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-xl text-[#29231F]">{member.name}</h3>
                    <p className="text-[11px] tracking-wider uppercase text-[#C79A9A] font-semibold mt-0.5">
                      {member.role}
                    </p>
                    <p className="text-[11px] text-[#59483F] mt-0.5">{member.experience}</p>
                    <p className="text-xs text-[#59483F] mt-2 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: PACKAGES & INDICATIVE PRICING (INR ₹)
         ===================================================================== */}
      <section id="packages" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C79A9A] font-semibold">
              Value Combos & Bridal Packages • Indicative INR (₹)
            </p>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
              Packages & Monthly Care Plans
            </SectionHeading>
            <p className="text-xs sm:text-sm text-[#59483F]">
              Thoughtfully bundled beauty packages for Tirunelveli brides, wedding guests, working women, and college students. All prices are sample indicative rates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PACKAGES_DATA.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between border ${
                  pkg.featured
                    ? 'bg-[#29231F] text-[#F8F6F2] border-[#29231F]'
                    : 'bg-[#E9DFD3]/45 text-[#29231F] border-[#59483F]/15'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9px] tracking-[0.16em] uppercase font-medium ${
                        pkg.featured
                          ? 'bg-[#D7C2A3] text-[#29231F]'
                          : 'bg-[#29231F] text-[#F8F6F2]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`text-[11px] ${
                        pkg.featured ? 'text-[#D7C2A3]' : 'text-[#59483F]'
                      }`}
                    >
                      {pkg.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl">{pkg.name}</h3>
                    <p
                      className={`text-xs mt-0.5 ${
                        pkg.featured ? 'text-white/75' : 'text-[#59483F]'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div className="py-2.5 border-y border-current/15">
                    <span className="font-serif text-2xl sm:text-3xl">{pkg.price}</span>
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        pkg.featured ? 'text-white/65' : 'text-[#59483F]'
                      }`}
                    >
                      {pkg.note}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {pkg.includes.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#D7C2A3]' : 'text-[#C79A9A]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-white/90' : 'text-[#29231F]'}>
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: GUEST STORIES (CLEARLY LABELLED DEMO TESTIMONIALS)
         ===================================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#E9DFD3]/45">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#59483F] mb-1">
              Sample Reviews • Clearly Labelled Demo Testimonials
            </p>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
              Guest Stories From Tirunelveli
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {TESTIMONIALS_DATA.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-[#F8F6F2] border border-[#59483F]/15 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-0.5 text-[#C79A9A]">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#E9DFD3] text-[#59483F] text-[9px] tracking-[0.14em] uppercase font-medium">
                      {rev.label}
                    </span>
                  </div>
                  <p className="font-serif text-lg text-[#29231F] leading-relaxed italic">
                    “{rev.quote}”
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#59483F]/15">
                  <p className="font-medium text-xs sm:text-sm text-[#29231F]">{rev.name}</p>
                  <p className="text-[11px] text-[#59483F]">
                    {rev.location} • {rev.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: CONTACT, LOCATION & FAQS (TIRUNELVELI, TAMIL NADU)
         ===================================================================== */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C79A9A] font-semibold">
              Contact & Location • Tirunelveli, Tamil Nadu, India
            </p>
            <SectionHeading className="font-serif text-2xl sm:text-4xl font-light text-[#29231F]">
              Visit or Reach Out to LUMIÈRE
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-[#E9DFD3]/55 border border-[#59483F]/15 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C79A9A] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg text-[#29231F]">Studio Location</h3>
                    <p className="text-xs sm:text-sm text-[#59483F] mt-0.5">
                      Tirunelveli, Tamil Nadu, India
                    </p>
                    <p className="text-[11px] text-[#59483F]/80 mt-0.5">
                      (Exact street address placeholder—will be updated once studio details are finalized)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#59483F]/15">
                  <Phone className="w-4 h-4 text-[#C79A9A] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg text-[#29231F]">Contact Details</h3>
                    <p className="text-xs sm:text-sm text-[#59483F] mt-0.5">
                      Phone / WhatsApp: +91 98XXX XXXXX (Placeholder)
                    </p>
                    <p className="text-xs sm:text-sm text-[#59483F]">
                      Email: hello@lumieretirunelveli.in (Placeholder)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#59483F]/15">
                  <Clock className="w-4 h-4 text-[#C79A9A] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg text-[#29231F]">Studio Hours</h3>
                    <p className="text-xs sm:text-sm text-[#59483F] mt-0.5">
                      Mon – Sat: 10:00 AM – 8:00 PM
                    </p>
                    <p className="text-xs sm:text-sm text-[#59483F]">
                      Sunday & Bridal Muhurtham: Morning Hours Available
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="p-3 rounded-xl bg-[#29231F] text-[#F8F6F2] flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] uppercase hover:bg-[#59483F] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D7C2A3]" />
                  <span>Services Menu</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="p-3 rounded-xl border border-[#29231F]/30 text-[#29231F] flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] uppercase hover:bg-[#E9DFD3] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C79A9A]" />
                  <span>Lookbook</span>
                </button>
              </div>
            </div>

            {/* Right Tirunelveli Embed Map */}
            <div className="lg:col-span-7 space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl text-[#29231F]">
                Tirunelveli, Tamil Nadu Map
              </h3>
              <p className="text-xs text-[#59483F]">
                General city view for Tirunelveli, Tamil Nadu, India (configurable once exact street address is confirmed).
              </p>
              <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#59483F]/20 bg-[#E9DFD3]">
                <iframe
                  title="Tirunelveli Tamil Nadu Location Map"
                  src="https://www.google.com/maps?q=Tirunelveli,Tamil+Nadu,India&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl space-y-2 pt-2">
            <h3 className="font-serif text-xl sm:text-2xl text-[#29231F]">
              Frequently Asked Questions
            </h3>
            <FAQAccordion items={GENERAL_FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 4. DEDICATED FULL-PAGE DEEP-DIVE VIEWS (ONLY FOR SPECIFIC INTERACTIONS)
// ============================================================================

// --- DEDICATED VIEW A: SERVICE DETAILS PAGE ---
const ServiceDetailsPage = ({ serviceId, onBackHome, openServiceDetail }) => {
  const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
  const relatedServices = SERVICES_DATA.filter(
    (s) => s.category === service.category && s.id !== service.id
  ).slice(0, 3);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          onClick={() => onBackHome('services')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#59483F] hover:text-[#29231F] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services Menu</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E9DFD3] text-[#29231F] text-[11px] tracking-[0.16em] uppercase">
              {service.category} • Tirunelveli
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-light text-[#29231F] leading-tight">
              {service.name}
            </h1>
            <p className="text-sm sm:text-base text-[#59483F] leading-relaxed">{service.intro}</p>

            <div className="grid grid-cols-2 gap-3.5 p-4 rounded-2xl bg-[#E9DFD3]/60 border border-[#59483F]/15">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#59483F]">Indicative Price</p>
                <p className="font-serif text-xl sm:text-2xl text-[#29231F] mt-0.5">{service.price}</p>
                <p className="text-[10px] text-[#59483F]/80">Sample INR rate</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#59483F]">Est. Duration</p>
                <p className="font-serif text-xl sm:text-2xl text-[#29231F] mt-0.5">
                  {service.duration}
                </p>
                <p className="text-[10px] text-[#59483F]/80">Unhurried session</p>
              </div>
            </div>

            <div className="pt-0.5">
              <StudioButton variant="outline" onClick={() => onBackHome('packages')}>
                View Combo Packages
              </StudioButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-[#E9DFD3] shadow-sm">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover img-zoom"
              />
            </div>
          </div>
        </div>

        {/* Highlights & Step-by-Step Process */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#E9DFD3]/50 border border-[#59483F]/15 h-fit">
            <h2 className="font-serif text-xl sm:text-2xl text-[#29231F] mb-4">
              What’s Included
            </h2>
            <ul className="space-y-2.5">
              {service.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#59483F]">
                  <span className="w-4 h-4 rounded-full bg-[#29231F] text-[#D7C2A3] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 pt-3 border-t border-[#59483F]/15 text-[11px] text-[#59483F]/85">
              Note: Cosmetic beauty and relaxation service only; no medical or dermatological outcomes are claimed.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl text-[#29231F]">Step-by-Step Ritual</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="p-4 rounded-xl bg-[#E9DFD3]/30 border border-[#59483F]/15 space-y-1"
                >
                  <span className="font-serif text-lg text-[#C79A9A]">{step.step}</span>
                  <h3 className="font-serif text-lg text-[#29231F]">{step.title}</h3>
                  <p className="text-xs text-[#59483F] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <div className="mt-10 max-w-3xl">
            <h2 className="font-serif text-xl sm:text-2xl text-[#29231F] mb-3">
              Treatment FAQs
            </h2>
            <FAQAccordion items={service.faqs} />
          </div>
        )}

        {/* Related Treatments */}
        {relatedServices.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#59483F]/15">
            <h2 className="font-serif text-xl sm:text-2xl text-[#29231F] mb-4">
              More in {service.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => openServiceDetail(rel.id)}
                  className="group cursor-pointer p-3.5 rounded-xl bg-[#E9DFD3]/45 border border-[#59483F]/15 flex items-center gap-3.5 hover:bg-[#E9DFD3] transition-colors"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base text-[#29231F]">{rel.name}</h3>
                    <p className="text-xs text-[#59483F] mt-0.5">
                      {rel.price} • {rel.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- DEDICATED VIEW B: BRIDAL STUDIO PAGE ---
const BridalStudioPage = ({ onBackHome, openServiceDetail }) => {
  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2]">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <button
            type="button"
            onClick={() => onBackHome('bridal')}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#59483F] hover:text-[#29231F] mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Page</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-6 space-y-3.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9DFD3] text-[#29231F] text-[11px] tracking-[0.16em] uppercase">
                <Crown className="w-3.5 h-3.5 text-[#59483F]" />
                <span>Bridal Makeup in Tirunelveli</span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-light text-[#29231F] leading-tight">
                Bridal Studio & Pre-Bridal Planning
              </h1>
              <p className="text-sm sm:text-base text-[#59483F] leading-relaxed">
                From early-morning Kanjeevaram Muhurtham ceremonies to evening receptions and engagement functions, our bridal team creates breathable, long-lasting looks tailored to Tirunelveli weddings.
              </p>
              <div className="pt-1">
                <StudioButton
                  variant="primary"
                  onClick={() => onBackHome('packages')}
                >
                  View Bridal Packages
                </StudioButton>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 max-w-md mx-auto lg:max-w-none">
              <div className="aspect-[4/4] rounded-xl overflow-hidden bg-[#E9DFD3]">
                <img
                  src={IMAGES.bridalTraditional}
                  alt="Traditional Muhurtham Bridal Makeup"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="aspect-[4/4] rounded-xl overflow-hidden bg-[#E9DFD3]">
                <img
                  src={IMAGES.bridalReception}
                  alt="Evening Reception Bridal Makeup"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bridal Occasion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              id: 'bridal-makeup',
              title: 'Muhurtham Bridal Makeup',
              price: 'Indicative ₹10,500 – ₹18,500',
              desc: 'HD skin-finish makeup, Kanjeevaram silk saree draping, temple jewelry pinning, and floral hairstyling.',
            },
            {
              id: 'engagement-makeup',
              title: 'Engagement & Nischayathartham',
              price: 'Indicative ₹5,500 – ₹9,500',
              desc: 'Soft-focus natural glow makeup, lashes, saree/lehenga draping, and romantic floral waves or bun.',
            },
            {
              id: 'reception-makeup',
              title: 'Evening Reception Glam',
              price: 'Indicative ₹7,500 – ₹12,500',
              desc: 'Stage-ready HD complexion makeup, shimmer eye detailing, and structured evening hairstyling.',
            },
          ].map((occ) => (
            <div
              key={occ.id}
              className="p-5 rounded-2xl bg-[#E9DFD3]/45 border border-[#59483F]/15 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#C79A9A] font-semibold">
                  {occ.price}
                </p>
                <h2 className="font-serif text-xl text-[#29231F]">{occ.title}</h2>
                <p className="text-xs sm:text-sm text-[#59483F] leading-relaxed">{occ.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => openServiceDetail(occ.id)}
                className="self-start text-[11px] tracking-[0.14em] uppercase font-semibold text-[#29231F] hover:text-[#59483F] underline underline-offset-4 cursor-pointer"
              >
                View Ritual Details →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN APPLICATION SHELL (SINGLE-PAGE + DEDICATED SUB-VIEWS)
// ============================================================================

export default function App() {
  // 'main' = Single-page scrolling studio; dedicated views open ONLY for:
  // 'service-detail', 'bridal-page'
  const [activeView, setActiveView] = useState('main');
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES_DATA[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'team', label: 'Team' },
    { id: 'packages', label: 'Packages' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const titles = {
      main: 'LUMIÈRE BEAUTY STUDIO | Women’s Beauty Salon in Tirunelveli',
      'service-detail': 'Treatment Details | LUMIÈRE BEAUTY STUDIO Tirunelveli',
      'bridal-page': 'Bridal Studio | LUMIÈRE BEAUTY STUDIO Tirunelveli',
    };
    document.title = titles[activeView] || titles.main;
  }, [activeView]);

  // Smooth scroll to section on the main single page (returning from sub-view if needed)
  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (activeView !== 'main') {
      setActiveView('main');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Open dedicated Service Details page
  const openServiceDetail = (svcId) => {
    setMobileMenuOpen(false);
    setSelectedServiceId(svcId);
    setActiveView('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open dedicated Bridal Studio page
  const openBridalPage = () => {
    setMobileMenuOpen(false);
    setActiveView('bridal-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-hidden selection:bg-[#C79A9A] selection:text-[#29231F]"
      style={{ backgroundColor: PALETTE.porcelain, color: PALETTE.espresso }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #F8F6F2;
          color: #29231F;
          overflow-x: hidden;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .img-zoom {
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .img-zoom:hover,
        .group:hover .img-zoom {
          transform: scale(1.06);
        }
      `}</style>

      {/* Top Announcement Bar */}
      <div
        className="w-full py-1.5 px-4 text-center text-[10px] sm:text-xs tracking-[0.15em] uppercase"
        style={{ backgroundColor: PALETTE.espresso, color: PALETTE.champagne }}
      >
        <span>
          Women’s Beauty Salon • Tirunelveli, Tamil Nadu • Indicative Pricing in ₹
        </span>
      </div>

      {/* Responsive Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8F6F2]/95 backdrop-blur-md border-b border-[#59483F]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="text-left cursor-pointer focus:outline-none"
          >
            <span className="block font-serif text-lg sm:text-xl tracking-[0.18em] text-[#29231F] leading-none">
              LUMIÈRE
            </span>
            <span className="block text-[8px] sm:text-[9px] tracking-[0.26em] uppercase text-[#59483F] mt-0.5">
              Beauty Studio • Tirunelveli
            </span>
          </button>

          {/* Desktop Navigation (Scrolls smoothly to sections on the single page) */}
          <nav className="hidden lg:flex items-center gap-5" aria-label="Main Navigation">
            {sectionLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="py-1 text-xs tracking-[0.15em] uppercase text-[#29231F] hover:text-[#59483F] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full border border-[#59483F]/25 flex items-center justify-center text-[#29231F] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F8F6F2] border-b border-[#59483F]/20 px-4 py-4 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              {sectionLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="py-2 px-3 rounded-lg text-left text-xs tracking-[0.14em] uppercase bg-[#E9DFD3]/55 text-[#29231F] hover:bg-[#D7C2A3]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area: Single-Page Default OR Dedicated Deep-Dive View */}
      <main className="flex-1">
        {activeView === 'main' && (
          <SinglePageStudio
            scrollToSection={scrollToSection}
            openServiceDetail={openServiceDetail}
            openBridalPage={openBridalPage}
          />
        )}

        {activeView === 'service-detail' && (
          <ServiceDetailsPage
            serviceId={selectedServiceId}
            onBackHome={scrollToSection}
            openServiceDetail={openServiceDetail}
          />
        )}

        {activeView === 'bridal-page' && (
          <BridalStudioPage
            onBackHome={scrollToSection}
            openServiceDetail={openServiceDetail}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#29231F] text-[#F8F6F2] pt-10 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/15 text-sm">
            <div className="space-y-2.5">
              <div>
                <span className="font-serif text-xl tracking-[0.18em] block">LUMIÈRE</span>
                <span className="text-[9px] tracking-[0.26em] uppercase text-[#D7C2A3]">
                  Beauty Studio • Tirunelveli
                </span>
              </div>
              <p className="text-white/70 text-xs leading-relaxed">
                Your Beauty, Our Passion. A welcoming women’s beauty salon in Tirunelveli, Tamil Nadu offering hair care, facials, bridal makeup, nail care, and monthly packages.
              </p>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#D7C2A3] mb-2.5">
                Page Sections
              </h3>
              <ul className="space-y-1.5 text-xs text-white/75">
                {sectionLinks.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="hover:text-[#D7C2A3] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#D7C2A3] mb-2.5">
                Treatment Guides
              </h3>
              <ul className="space-y-1.5 text-xs text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={openBridalPage}
                    className="hover:text-[#D7C2A3] cursor-pointer"
                  >
                    Bridal Studio & Packages
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openServiceDetail('facial-treatments')}
                    className="hover:text-[#D7C2A3] cursor-pointer"
                  >
                    Facial & Skincare Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openServiceDetail('haircut-styling')}
                    className="hover:text-[#D7C2A3] cursor-pointer"
                  >
                    Haircut & Styling Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openServiceDetail('manicure')}
                    className="hover:text-[#D7C2A3] cursor-pointer"
                  >
                    Manicure & Nail Care
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-1.5 text-xs text-white/75">
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#D7C2A3] mb-2.5">
                Tirunelveli Studio Info
              </h3>
              <p>Tirunelveli, Tamil Nadu, India</p>
              <p>Phone: +91 98XXX XXXXX (Placeholder)</p>
              <p>Hours: 10:00 AM – 8:00 PM</p>
              <p className="text-[11px] text-white/50 pt-1">
                All INR (₹) prices are indicative. Staff profiles and reviews are sample showcases.
              </p>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
            <p>© {new Date().getFullYear()} LUMIÈRE BEAUTY STUDIO – Tirunelveli.</p>
            <p>Women’s Beauty Parlour & Bridal Studio • Tirunelveli, Tamil Nadu</p>
          </div>
        </div>
      </footer>
    </div>
  );
}