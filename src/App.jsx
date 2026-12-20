import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import HeroSection from "./components/HeroSection/HeroSection.jsx";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts.jsx";
import CategoriesSection from "./components/CategoriesSection/CategoriesSection.jsx";
import AboutSection from "./components/AboutSection/AboutSection.jsx";
import CatalogSection from "./components/CatalogSection/CatalogSection.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
      <HeroSection />
         <FeaturedProducts />
        <CategoriesSection />
        <CatalogSection />
       <AboutSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
