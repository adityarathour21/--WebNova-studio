import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { agencyConfig } from '../config/agencyConfig';
import SeoHead from '../components/common/SeoHead';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import PricingSection from '../components/sections/PricingSection';
import CostEstimatorSection from '../components/sections/CostEstimatorSection';
import ProcessSection from '../components/sections/ProcessSection';
import AboutSection from '../components/sections/AboutSection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState('Professional');
  const [formPrefill, setFormPrefill] = useState(null);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChoosePlan = useCallback(
    (plan) => {
      setSelectedPackage(plan.name);
      setFormPrefill({
        selectedPackage: plan.name,
        budget: plan.budgetMatch,
        websiteType: plan.websiteTypeMatch,
        requirements: `Interested in the ${plan.name} package (${plan.price} USD). Please connect with me to discuss next steps.`,
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectService = useCallback(
    (serviceTitle) => {
      setFormPrefill({
        websiteType: serviceTitle,
        requirements: `I would like an enquiry for: ${serviceTitle}.`,
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleApplyEstimate = useCallback(
    (estimate) => {
      setSelectedPackage(estimate.selectedPackage);
      setFormPrefill(estimate);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SeoHead
        title={agencyConfig.seo.defaultTitle}
        description={agencyConfig.seo.defaultDescription}
      />
      <HeroSection />
      <ServicesSection onSelectService={handleSelectService} />
      <PortfolioSection />
      <PricingSection
        selectedPackage={selectedPackage}
        onChoosePlan={handleChoosePlan}
      />
      <CostEstimatorSection onApplyEstimate={handleApplyEstimate} />
      <ProcessSection />
      <AboutSection />
      <FaqSection />
      <ContactSection prefillData={formPrefill} />
    </motion.main>
  );
}
