import { Route, Routes } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import HeroSection from "./components/HeroSection/HeroSection.jsx";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts.jsx";
import CategoriesSection from "./components/CategoriesSection/CategoriesSection.jsx";
import AboutSection from "./components/AboutSection/AboutSection.jsx";
import CatalogSection from "./components/CatalogSection/CatalogSection.jsx";
import ProductDetail from "./pages/ProductDetail/ProductDetail.jsx";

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
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
