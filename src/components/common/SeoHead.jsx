import { useEffect } from 'react';
import { agencyConfig } from '../../config/agencyConfig';

export default function SeoHead({ title, description }) {
  useEffect(() => {
    document.title = title || agencyConfig.seo.defaultTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || agencyConfig.seo.defaultDescription);
    }
  }, [title, description]);

  return null;
}
