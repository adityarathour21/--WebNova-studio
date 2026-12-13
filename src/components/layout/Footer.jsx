import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { portfolioProjects } from '../../data/portfolio';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-obsidian-950/90 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div>
            <BrandLogo showTagline />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {agencyConfig.brand.tagline}. We partner with international startups, local businesses,
              and independent brands to build websites engineered for real enquiries.
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {agencyConfig.navigation.map((item) => {
                const sectionId = item.href.split('#')[1];
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleSectionLink(e, sectionId)}
                      className="transition-colors hover:text-electric-400"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href="/#estimator"
                  onClick={(e) => handleSectionLink(e, 'estimator')}
                  className="transition-colors hover:text-electric-400"
                >
                  Cost Estimator
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleSectionLink(e, 'faq')}
                  className="transition-colors hover:text-electric-400"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Concept Demo showcase */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Concept Demos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {portfolioProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={project.route}
                    className="transition-colors hover:text-electric-400"
                  >
                    {project.title} ({project.category})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <a
                  href={`mailto:${agencyConfig.contact.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {agencyConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <a
                  href={agencyConfig.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {agencyConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <span>{agencyConfig.brand.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <span>{agencyConfig.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {agencyConfig.brand.name}. All rights reserved. Domain & hosting charges are separate.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-slate-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
