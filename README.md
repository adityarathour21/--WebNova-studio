# WebNova Studio — Agency Website

A production-ready, conversion-focused web development agency website built for **WebNova Studio** using **React + Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router**.

## Features

- **Modern Dark Agency Aesthetic**: Electric blue and purple gradients, glassmorphism cards, animated ambient orbs, and responsive mobile-first layouts.
- **Interactive Hero & Device Mockups**: Switchable Desktop Storefront and Mobile Booking UI previews plus animated technology badges.
- **8 Core Services**: Business Website Development, E-commerce, Portfolio Websites, Landing Pages, Custom Web Apps, Website Redesign, SEO Optimization, and Website Maintenance.
- **6 Live Concept Demo Websites**:
  - **Saffron & Ember** (`/demo/restaurant`) — Filterable menu, pure-veg toggle, table booking preview.
  - **IronPulse Arena** (`/demo/gym`) — Live BMI calculator, day-wise class tabs, billing toggle.
  - **Aurelia Estates** (`/demo/real-estate`) — City & BHK filters, Home Loan EMI calculator, modal booking.
  - **Vastra Atelier** (`/demo/fashion`) — Product filtering, wishlist, size selection, slide-over shopping bag.
  - **Aura Luxe Salon** (`/demo/salon`) — Interactive multi-treatment appointment builder & stylist picker.
  - **Arjun Mehta Studio** (`/demo/personal-portfolio`) — Interactive case study modals & capability showcase.
- **Transparent USD Pricing**: Starter ($599), Professional ($899 — Best Value), Premium ($1,299), E-commerce Development (Starting at $5,000), Custom Web Applications (Starting at $10,000), Website Maintenance ($49/month), and explicit disclosure that domain & hosting charges are separate. Clicking **Choose Plan** automatically pre-selects the package in the enquiry form.
- **Dynamic Project Cost Estimator**: Interactive scope, page count slider, and add-ons calculator that syncs directly with the enquiry form or WhatsApp.
- **6-Step Development Timeline & FAQ Accordion**.
- **Configurable Enquiry Form & WhatsApp Integration**: Supports REST endpoints (Formspree, Web3Forms, custom APIs) or EmailJS via `.env` variables, plus pre-filled WhatsApp enquiries and a floating WhatsApp menu.
- **Legal Pages**: Built-in `/privacy-policy` and `/terms` routes.

---

## Folder Structure

```text
webnova-studio/
├── public/
│   └── favicon.svg
├── src/
│   ├── config/
│   │   └── agencyConfig.js          # Central editable branding, WhatsApp, email & nav config
│   ├── data/
│   │   ├── faq.js
│   │   ├── portfolio.js
│   │   ├── pricing.js
│   │   ├── process.js
│   │   └── services.js
│   ├── components/
│   │   ├── common/
│   │   │   ├── AnimatedBackground.jsx
│   │   │   ├── BrandLogo.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── SeoHead.jsx
│   │   ├── layout/
│   │   │   ├── FloatingWhatsApp.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ScrollToTop.jsx
│   │   └── sections/
│   │       ├── AboutSection.jsx
│   │       ├── ContactSection.jsx
│   │       ├── CostEstimatorSection.jsx
│   │       ├── FaqSection.jsx
│   │       ├── HeroSection.jsx
│   │       ├── PortfolioSection.jsx
│   │       ├── PricingSection.jsx
│   │       ├── ProcessSection.jsx
│   │       └── ServicesSection.jsx
│   ├── pages/
│   │   ├── demos/
│   │   │   ├── DemoLayout.jsx
│   │   │   ├── FashionDemo.jsx
│   │   │   ├── GymDemo.jsx
│   │   │   ├── PortfolioDemo.jsx
│   │   │   ├── RealEstateDemo.jsx
│   │   │   ├── RestaurantDemo.jsx
│   │   │   └── SalonDemo.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── PrivacyPolicyPage.jsx
│   │   └── TermsPage.jsx
│   ├── utils/
│   │   ├── currency.js
│   │   ├── submitEnquiry.js
│   │   └── whatsapp.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Local Installation (VS Code)

1. Open the `webnova-studio` folder in **VS Code**.
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Create your environment file from the template:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Customizing Branding, Pricing & Contact Info

- **Brand, Phone, Email & WhatsApp Number**: Edit `src/config/agencyConfig.js` or set `VITE_AGENCY_NAME`, `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, and `VITE_CONTACT_PHONE` in `.env`.
- **Pricing & Estimator**: Edit `src/data/pricing.js`.
- **Services, Process & FAQs**: Edit `src/data/services.js`, `src/data/process.js`, and `src/data/faq.js`.

---

## Configuring the Enquiry Form Backend

By default, if no backend environment variable is configured, the contact form explicitly notifies the user instead of simulating a fake success and offers a one-click WhatsApp fallback.

Choose either option in `.env`:

### Option A — Formspree / Web3Forms / Custom JSON API
```env
VITE_ENQUIRY_ENDPOINT="https://formspree.io/f/your_form_id"
# Or for Web3Forms:
# VITE_ENQUIRY_ENDPOINT="https://api.web3forms.com/submit"
# VITE_WEB3FORMS_ACCESS_KEY="your_public_access_key"
```

### Option B — EmailJS
```env
VITE_EMAILJS_SERVICE_ID="your_service_id"
VITE_EMAILJS_TEMPLATE_ID="your_template_id"
VITE_EMAILJS_PUBLIC_KEY="your_public_key"
```

---

## Deployment Instructions

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` folder to any static/SPA hosting provider:
   - **Vercel**: Import the repo, set build command `npm run build`, output directory `dist`, and add your `VITE_*` environment variables in Project Settings. Add a `vercel.json` SPA rewrite if using deep links:
     ```json
     {
       "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
     }
     ```
   - **Netlify**: Build command `npm run build`, publish directory `dist`, and add `_redirects` (`/* /index.html 200`) in `public/` for React Router SPA routes.
   - **Firebase Hosting / Cloudflare Pages**: Configure SPA fallback to `index.html`.
