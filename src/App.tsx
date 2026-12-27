// src/App.tsx
import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// The home page is the main landing page: bundled with the app (no extra
// request before the hero can render). Other pages stay lazy-loaded.
import Index from "./pages/Index";
const NotFound = lazy(() => import("./pages/NotFound"));
const Admin = lazy(() => import("./pages/Admin"));
const Realisations = lazy(() => import("./pages/Realisations"));
const CityPage = lazy(() => import("./pages/CityPage"));
const CityServicePage = lazy(() => import("./pages/CityServicePage"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const Confidentialite = lazy(() => import("./pages/Confidentialite"));
const Avis = lazy(() => import("./pages/Avis"));
const CookieConsent = lazy(() => import("@/components/CookieConsent"));
import { DEFAULT_CITY, SERVICES } from "./data/seo";
import ScrollToTop from "@/components/ScrollToTop";
// ✅ pages services

// The router is provided by main.tsx (browser) and entry-server.tsx (build).
const App = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="/realisations" element={<Realisations />} />

            <Route path="/realisations/:projectSlug" element={<ProjectPage />} />
            <Route path="/confidentialite" element={<Confidentialite />} />

            {/* ✅ pages services */}
            <Route path="/artisan-peintre-cambrai" element={<Navigate to="/artisan-peintre/cambrai-59400" replace />} />

            {SERVICES.map((service) => (
              <Route key={service.slug} path={service.path} element={<Navigate to={`/${service.slug}/${DEFAULT_CITY.slug}`} replace />} />
            ))}
            <Route path={`/${DEFAULT_CITY.slug}`} element={<Navigate to="/" replace />} />
            {/* SEO city routes */}
            <Route path="/:citySlug" element={<CityPage />} />
            <Route path="/:serviceSlug/:citySlug" element={<CityServicePage />} />
            <Route path="/avis" element={<Avis />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Suspense fallback={null}>
          <CookieConsent />
        </Suspense>
    </>
  );
};

export default App;
