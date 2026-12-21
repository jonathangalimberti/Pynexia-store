import { Route, Routes } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import HeroSection from "./components/HeroSection/HeroSection.jsx";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts.jsx";
import CategoriesSection from "./components/CategoriesSection/CategoriesSection.jsx";
import AboutSection from "./components/AboutSection/AboutSection.jsx";
import CatalogSection from "./components/CatalogSection/CatalogSection.jsx";
import ProductDetail from "./pages/ProductDetail/ProductDetail.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import PaymentAccepted from "./pages/Checkout/PaymentAccepted.jsx";
import PaymentDenied from "./pages/Checkout/PaymentDenied.jsx";
import PaymentForm from "./pages/Checkout/PaymentForm.jsx";
import CheckoutLayout from "./pages/Checkout/CheckoutLayout.jsx";
import NotFound from "./pages/NotFound.jsx";

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
      <CatalogSection />
      <AboutSection />
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/checkout" element={<CheckoutLayout />}>
            <Route index element={<Checkout />} />
            <Route path="form" element={<PaymentForm />} />
            <Route path="form/denied" element={<PaymentDenied />} />
            <Route path="form/accepted" element={<PaymentAccepted />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
