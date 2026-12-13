import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { SiteLayout } from '../components/SiteLayout/SiteLayout';

const HomePage = lazy(() =>
  import('../pages/HomePage').then((module) => ({ default: module.HomePage })),
);
const ContentPage = lazy(() =>
  import('../pages/ContentPage').then((module) => ({ default: module.ContentPage })),
);
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const FaqPage = lazy(() =>
  import('../pages/FaqPage').then((module) => ({ default: module.FaqPage })),
);
const NriPage = lazy(() =>
  import('../pages/NriPage').then((module) => ({ default: module.NriPage })),
);
const NewsUpdatesPage = lazy(() =>
  import('../pages/NewsUpdatesPage').then((module) => ({ default: module.NewsUpdatesPage })),
);
const GalleryPage = lazy(() =>
  import('../pages/GalleryPage').then((module) => ({ default: module.GalleryPage })),
);
const GramaBharathiPage = lazy(() =>
  import('../pages/GramaBharathiPage').then((module) => ({ default: module.GramaBharathiPage })),
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <span className="sr-only">Loading page</span>
      <div className="page-loader__hero">
        <div className="container page-loader__copy">
          <span className="skeleton-line skeleton-line--short" />
          <span className="skeleton-line skeleton-line--title" />
          <span className="skeleton-line skeleton-line--body" />
        </div>
      </div>
      <div className="container page-loader__cards" aria-hidden="true">
        <span className="skeleton-card" />
        <span className="skeleton-card" />
        <span className="skeleton-card" />
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<ContentPage pageKey="about" />} />
          <Route path="about-village" element={<ContentPage pageKey="about" />} />
          <Route path="history" element={<ContentPage pageKey="history" />} />
          <Route path="attractions" element={<ContentPage pageKey="attractions" />} />
          <Route path="tourism" element={<ContentPage pageKey="attractions" />} />
          <Route path="culture" element={<ContentPage pageKey="culture" />} />
          <Route path="festivals" element={<Navigate replace to="/culture" />} />
          <Route path="events" element={<NewsUpdatesPage />} />
          <Route path="news-updates" element={<NewsUpdatesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="services" element={<ContentPage pageKey="services" />} />
          <Route path="farmers-corner" element={<ContentPage pageKey="services" />} />
          <Route path="projects" element={<ContentPage pageKey="projects" />} />
          <Route path="nri" element={<NriPage />} />
          <Route path="nri-contributions" element={<NriPage />} />
          <Route path="grama-bharathi" element={<GramaBharathiPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route
            path="infrastructure/rrr-nalgonda"
            element={<Navigate replace to="/events#rrr-nalgonda" />}
          />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
