import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FestivalBanner } from './components/FestivalBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { BlogListPage, BlogDetailPage } from './pages/BlogPage';
import { LoginPage } from './pages/LoginPage';
import { AccountPage } from './pages/AccountPage';
import { StoresPage } from './pages/StoresPage';
import { AdminPage } from './pages/AdminPage';
import { AboutPage, B2BPage, LegalPage } from './pages/InfoPages';

export function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-[#FFFDFB]">
            <FestivalBanner />
            <Navbar lang={lang} setLang={setLang} />
            <CartDrawer />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage lang={lang} />} />
                <Route path="/shop" element={<ShopPage lang={lang} />} />
                <Route path="/product/:id" element={<ProductDetailPage lang={lang} />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/track-order" element={<TrackOrderPage />} />
                <Route path="/track" element={<TrackOrderPage />} />
                <Route path="/blog" element={<BlogListPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage lang={lang} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/my-account" element={<AccountPage />} />
                <Route path="/find-stores" element={<StoresPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/b2b" element={<B2BPage />} />
                <Route
                  path="/privacy"
                  element={<LegalPage title="Privacy Policy" body="We respect your privacy and protect all order, address, and contact information strictly for order fulfillment and customer support." />}
                />
                <Route
                  path="/terms"
                  element={<LegalPage title="Terms of Service" body="All orders are freshly packed in Prayagraj and shipped via Delhivery across India." />}
                />
                <Route
                  path="/refund"
                  element={<LegalPage title="Refund & Cancellation Policy" body="Damaged or incorrect items reported within 48 hours of delivery with unboxing photos are eligible for replacement or refund." />}
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
