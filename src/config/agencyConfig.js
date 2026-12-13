/**
 * Central Agency Configuration
 * ---------------------------------------------------------------------------
 * Edit this file (or set matching VITE_* environment variables in .env)
 * to update WebNova Studio branding, international WhatsApp contact details,
 * email, pricing defaults, and SEO metadata across the entire website.
 */

const env = import.meta.env;

export const agencyConfig = {
  brand: {
    name: env.VITE_AGENCY_NAME || 'WebNova Studio',
    shortName: 'WebNova',
    tagline: 'Conversion-Focused Web Engineering for Global Businesses',
    location: 'Remote-First Studio • Serving Clients Worldwide',
    currencySymbol: '$',
    currencyCode: 'USD',
  },
  contact: {
    // International format without '+' or spaces (used in https://wa.me/<number>)
    whatsappNumber: env.VITE_WHATSAPP_NUMBER || '91 7398178379',
    phoneDisplay: env.VITE_CONTACT_PHONE || '+91 7398178379',
    phoneHref: `tel:${(env.VITE_CONTACT_PHONE || '+917398178379').replace(/\s+/g, '')}`,
    email: env.VITE_CONTACT_EMAIL || 'adityarathour211660@gmail.com',
    workingHours: 'Mon – Sat, Flexible Global Timezones (IST / GMT / EST)',
    defaultWhatsAppMessage:
      'Hi WebNova Studio, I would like a free consultation and USD quote for a new website project.',
  },
  navigation: [
    { label: 'Home', href: '/#home' },
    { label: 'Services', href: '/#services' },
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],
  seo: {
    defaultTitle: 'WebNova Studio — We Build Websites That Grow Your Business',
    defaultDescription:
      'WebNova Studio designs and builds fast, conversion-focused websites, e-commerce stores, and custom web applications for international startups, local businesses, and personal brands.',
  },
  legal: {
    lastUpdated: 'December 2026',
    jurisdiction: 'International Commercial Standards',
  },
};
