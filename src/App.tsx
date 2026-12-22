import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { WishlistProvider } from './context/WishlistContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { OverviewPage } from './pages/OverviewPage';
import { ConfigurationsPage } from './pages/ConfigurationsPage';
import { FloorPlansPage } from './pages/FloorPlansPage';
import { VirtualTourPage } from './pages/VirtualTourPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { LocationPage } from './pages/LocationPage';
import { GalleryPage } from './pages/GalleryPage';
import { ConstructionPage } from './pages/ConstructionPage';
import { PricingPage } from './pages/PricingPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { BookVisitPage } from './pages/BookVisitPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';

export function App() {
  return (
    <LanguageProvider>
      <WishlistProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <MainLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/overview" element={<OverviewPage />} />
              <Route path="/configurations" element={<ConfigurationsPage />} />
              <Route path="/configurations/:slug" element={<ConfigurationsPage />} />
              <Route path="/floor-plans" element={<FloorPlansPage />} />
              <Route path="/virtual-tour" element={<VirtualTourPage />} />
              <Route path="/amenities" element={<AmenitiesPage />} />
              <Route path="/location" element={<LocationPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/construction" element={<ConstructionPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/developer" element={<DeveloperPage />} />
              <Route path="/book-visit" element={<BookVisitPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </WishlistProvider>
    </LanguageProvider>
  );
}

export default App;
