import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import AnimatedBackground from './components/common/AnimatedBackground';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import { BackToTopButton, RouteScrollHandler } from './components/layout/ScrollToTop';
import HomePage from './pages/HomePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

// Lazy-load interactive demo pages to keep initial bundle lean and fast
const RestaurantDemo = lazy(() => import('./pages/demos/RestaurantDemo'));
const GymDemo = lazy(() => import('./pages/demos/GymDemo'));
const RealEstateDemo = lazy(() => import('./pages/demos/RealEstateDemo'));
const FashionDemo = lazy(() => import('./pages/demos/FashionDemo'));
const SalonDemo = lazy(() => import('./pages/demos/SalonDemo'));
const PortfolioDemo = lazy(() => import('./pages/demos/PortfolioDemo'));

function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-slate-300">
        <Loader2 className="h-4 w-4 animate-spin text-electric-400" />
        Loading interactive experience...
      </div>
    </div>
  );
}

function MainSiteLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <FloatingWhatsApp />
      <BackToTopButton />
    </>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <RouteScrollHandler />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            path="/"
            element={
              <MainSiteLayout>
                <HomePage />
              </MainSiteLayout>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <MainSiteLayout>
                <PrivacyPolicyPage />
              </MainSiteLayout>
            }
          />
          <Route
            path="/terms"
            element={
              <MainSiteLayout>
                <TermsPage />
              </MainSiteLayout>
            }
          />

          {/* Interactive Concept Demos */}
          <Route path="/demo/restaurant" element={<RestaurantDemo />} />
          <Route path="/demo/gym" element={<GymDemo />} />
          <Route path="/demo/real-estate" element={<RealEstateDemo />} />
          <Route path="/demo/fashion" element={<FashionDemo />} />
          <Route path="/demo/salon" element={<SalonDemo />} />
          <Route path="/demo/personal-portfolio" element={<PortfolioDemo />} />

          <Route
            path="*"
            element={
              <MainSiteLayout>
                <NotFoundPage />
              </MainSiteLayout>
            }
          />
        </Routes>
      </Suspense>
    </div>
  );
}
