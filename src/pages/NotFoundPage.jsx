import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-4 pt-24 text-center">
      <SeoHead title="Page Not Found — WebNova Studio" />
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-400/30 bg-electric-500/15 text-electric-400">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-4xl font-bold text-white">404 — Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-400">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" />
        Return to WebNova Studio
      </Link>
    </main>
  );
}
