import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Sparkles } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SeoHead from '../../components/common/SeoHead';

export default function DemoLayout({
  projectName,
  category,
  children,
}) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${agencyConfig.brand.name}, I liked the "${projectName}" (${category}) concept demo and want a similar website for my business.`
  );

  return (
    <div className="min-h-screen bg-obsidian-950 text-slate-100">
      <SeoHead
        title={`${projectName} — ${category} Concept Demo | ${agencyConfig.brand.name}`}
        description={`Interactive ${category} concept project built by ${agencyConfig.brand.name}.`}
      />

      {/* Sticky Concept Banner */}
      <div className="sticky top-0 z-50 border-b border-white/15 bg-obsidian-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-electric-400/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-electric-400/35 bg-electric-500/15 px-2.5 py-0.5 font-semibold text-electric-300">
                <Sparkles className="h-3 w-3" />
                Concept Project
              </span>
              <span className="hidden text-slate-400 sm:inline">
                {projectName} • Built by {agencyConfig.brand.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Want Similar Site?</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
            <Link
              to="/#contact"
              className="btn-primary px-3.5 py-1.5 text-xs"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
