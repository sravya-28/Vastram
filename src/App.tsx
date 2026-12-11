import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { CraftsmanshipPage } from './pages/CraftsmanshipPage';
import { ContactPage } from './pages/ContactPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InfoPage } from './pages/InfoPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionsPage />} />
              <Route path="/product/:slug" element={<ProductDetailsPage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route
                path="/shipping-returns"
                element={<InfoPage kind="shipping-returns" />}
              />
              <Route path="/faqs" element={<InfoPage kind="faqs" />} />
              <Route
                path="/privacy-policy"
                element={<InfoPage kind="privacy" />}
              />
              <Route path="/terms" element={<InfoPage kind="terms" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
