import { agencyConfig } from '../config/agencyConfig';

/**
 * Checks whether an enquiry delivery backend is configured via environment variables.
 * Never fabricates or simulates success when unconfigured.
 */
export function getEnquiryBackendStatus() {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim();
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (endpoint) {
    return {
      configured: true,
      mode: web3formsKey ? 'web3forms' : 'endpoint',
    };
  }

  if (emailJsService && emailJsTemplate && emailJsPublicKey) {
    return {
      configured: true,
      mode: 'emailjs',
    };
  }

  return {
    configured: false,
    mode: 'unconfigured',
  };
}

/**
 * Submits a validated lead enquiry to the configured endpoint or EmailJS service.
 * Throws a descriptive error if no backend is configured or if delivery fails.
 * @param {Record<string, string>} payload
 */
export async function submitEnquiry(payload) {
  const status = getEnquiryBackendStatus();

  if (!status.configured) {
    throw new Error(
      'Enquiry backend is not configured yet. Configure VITE_ENQUIRY_ENDPOINT or VITE_EMAILJS_* in .env, or send your enquiry directly via WhatsApp below.'
    );
  }

  if (status.mode === 'endpoint' || status.mode === 'web3forms') {
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT.trim();
    const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

    const body = {
      ...payload,
      agency: agencyConfig.brand.name,
      submittedAt: new Date().toISOString(),
      ...(web3formsKey
        ? {
            access_key: web3formsKey,
            subject: `New Website Enquiry: ${payload.fullName} (${payload.selectedPackage || 'General'})`,
          }
        : {}),
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      let errorDetail = `Server responded with status ${response.status}`;
      try {
        const json = await response.json();
        if (json?.message || json?.error) {
          errorDetail = json.message || json.error;
        }
      } catch {
        // Keep status message when response is not JSON
      }
      throw new Error(errorDetail);
    }

    return { provider: status.mode };
  }

  // EmailJS REST API integration (no extra SDK dependency needed)
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID.trim(),
      template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID.trim(),
      user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY.trim(),
      template_params: {
        agency_name: agencyConfig.brand.name,
        full_name: payload.fullName,
        business_name: payload.businessName,
        email: payload.email,
        phone: payload.phone,
        website_type: payload.websiteType,
        budget: payload.budget,
        selected_package: payload.selectedPackage,
        requirements: payload.requirements,
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Email service responded with status ${response.status}`);
  }

  return { provider: 'emailjs' };
}
