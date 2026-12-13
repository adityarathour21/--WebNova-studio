import { agencyConfig } from '../config/agencyConfig';

/**
 * Generates a properly encoded WhatsApp URL using the configured international number.
 * @param {string} message - Custom pre-filled enquiry text.
 * @returns {string}
 */
export function buildWhatsAppUrl(message = agencyConfig.contact.defaultWhatsAppMessage) {
  const digits = String(agencyConfig.contact.whatsappNumber).replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Builds a pre-filled WhatsApp enquiry message for a specific USD pricing package.
 * @param {{ name: string, price: string }} plan
 * @returns {string}
 */
export function buildPlanWhatsAppUrl(plan) {
  const text = `Hi ${agencyConfig.brand.name}, I'm interested in the *${plan.name}* package (${plan.price} USD). Could you share the next steps, timeline, and availability?`;
  return buildWhatsAppUrl(text);
}

/**
 * Builds a pre-filled WhatsApp enquiry message from project form or estimator details.
 * @param {Record<string, string>} details
 * @returns {string}
 */
export function buildDetailedWhatsAppUrl(details) {
  const lines = [
    `Hi ${agencyConfig.brand.name}, I'd like to discuss a website project (USD quote):`,
    details.fullName ? `• Name: ${details.fullName}` : null,
    details.businessName ? `• Business: ${details.businessName}` : null,
    details.phone ? `• Phone / WhatsApp: ${details.phone}` : null,
    details.email ? `• Email: ${details.email}` : null,
    details.websiteType ? `• Website Type: ${details.websiteType}` : null,
    details.selectedPackage ? `• Selected Package: ${details.selectedPackage}` : null,
    details.budget ? `• Budget (USD): ${details.budget}` : null,
    details.requirements ? `• Requirements: ${details.requirements}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}
