export const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$599',
    numericPrice: 599,
    billingNote: 'USD • One-time fee',
    description:
      'Perfect for small businesses ready to establish a professional online presence.',
    recommended: false,
    features: [
      'Custom single-page website',
      'Mobile responsive design',
      'Contact form',
      'WhatsApp integration',
      'Basic SEO setup',
      '1 revision round',
      '7-day post-launch support',
    ],
    deliveryEstimate: '4–6 business days',
    budgetMatch: 'Under $1,000',
    websiteTypeMatch: 'Landing Page Development',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$899',
    numericPrice: 899,
    billingNote: 'USD • One-time fee',
    description:
      'Built for growing businesses looking to attract more customers and generate qualified leads.',
    recommended: true,
    badge: 'Best Value',
    features: [
      'Everything in Starter',
      'Up to 5 custom pages',
      'Premium UI/UX design',
      'Advanced animations',
      'On-page SEO',
      '2 revision rounds',
      '15-day post-launch support',
    ],
    deliveryEstimate: '7–10 business days',
    budgetMatch: 'Under $1,000',
    websiteTypeMatch: 'Business Website Development',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$1,299',
    numericPrice: 1299,
    billingNote: 'USD • One-time fee',
    description:
      'A powerful custom website for ambitious brands looking to stand out and scale their digital presence.',
    recommended: false,
    features: [
      'Everything in Professional',
      'Up to 10 custom pages',
      'Advanced integrations',
      'Custom animations',
      'Performance optimization',
      'Technical SEO',
      '3 revision rounds',
      '30-day post-launch support',
    ],
    deliveryEstimate: '12–16 business days',
    budgetMatch: '$1,000 – $2,499',
    websiteTypeMatch: 'Business Website Development',
  },
];

export const specializedPlans = [
  {
    id: 'ecommerce',
    name: 'E-commerce Development',
    price: 'Starting at $5,000',
    numericPrice: 5000,
    billingNote: 'USD • Project-based scope',
    description:
      'Custom online stores designed to deliver seamless shopping experiences and support global business growth.',
    features: [
      'Custom storefront design',
      'Product catalogue and management',
      'Shopping cart and checkout',
      'Payment gateway integration',
      'Order management',
      'Mobile-first design',
      'Technical SEO',
    ],
    deliveryEstimate: '2–3 weeks',
    budgetMatch: '$5,000 – $9,999',
    websiteTypeMatch: 'E-commerce Development',
    image: '/images/ecommerce-development.webp',
    imageAlt:
      'Illustrative concept mockup of a modern luxury e-commerce website displayed on a laptop and smartphone with product catalogue and checkout interface',
  },
  {
    id: 'webapp',
    name: 'Custom Web Applications',
    price: 'Starting at $10,000',
    numericPrice: 10000,
    billingNote: 'USD • Project-based scope',
    description:
      'Scalable custom web applications, intelligent dashboards, and business platforms tailored to your operational requirements.',
    features: [
      'Custom full-stack development',
      'User authentication',
      'Database integration',
      'Admin dashboards',
      'REST API integration',
      'Testing and documentation',
      '30-day post-launch support',
    ],
    deliveryEstimate: '3–5 weeks',
    budgetMatch: '$10,000+',
    websiteTypeMatch: 'Custom Web Applications',
    image: '/images/custom-web-application.webp',
    imageAlt:
      'Illustrative concept mockup of an enterprise SaaS custom web application displayed on a laptop showing interactive analytics graphs and an admin dashboard',
  },
];

export const maintenancePlan = {
  id: 'maintenance',
  name: 'Website Maintenance',
  price: '$49/month',
  numericPrice: 49,
  description:
    'Keep your website fast, secure, and up-to-date after launch with regular backups, content edits, and priority support.',
  highlights: [
    'Monthly content & image updates',
    'Performance & uptime monitoring',
    'Dependency & security patches',
    'Priority WhatsApp & email support',
  ],
  budgetMatch: 'Under $1,000',
  websiteTypeMatch: 'Website Maintenance',
};

export const estimatorConfig = {
  projectTypes: [
    { id: 'landing', label: 'Starter / Single-Page Website', baseCost: 599, baseDays: 5, recommendedPlan: 'Starter' },
    { id: 'business', label: 'Multi-Page Business Website', baseCost: 899, baseDays: 8, recommendedPlan: 'Professional' },
    { id: 'portfolio', label: 'Personal Brand / Portfolio', baseCost: 899, baseDays: 7, recommendedPlan: 'Professional' },
    { id: 'premium-site', label: 'Premium Corporate Website', baseCost: 1299, baseDays: 14, recommendedPlan: 'Premium' },
    { id: 'ecommerce', label: 'E-commerce Storefront', baseCost: 5000, baseDays: 16, recommendedPlan: 'E-commerce Development' },
    { id: 'webapp', label: 'Custom Web Application', baseCost: 10000, baseDays: 22, recommendedPlan: 'Custom Web Applications' },
  ],
  addons: [
    { id: 'animations', label: 'Custom Motion & Interactive UI', cost: 149, days: 2 },
    { id: 'seo', label: 'Technical & Global SEO Setup', cost: 199, days: 2 },
    { id: 'booking', label: 'Appointment / Table Booking Flow', cost: 299, days: 3 },
    { id: 'cms', label: 'Editable Content / Catalog Data', cost: 249, days: 3 },
    { id: 'copy', label: 'Conversion Copywriting Polish', cost: 149, days: 2 },
    { id: 'maintenance', label: 'First Month Maintenance Included', cost: 49, days: 0 },
  ],
};
