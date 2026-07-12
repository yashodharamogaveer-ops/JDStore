import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Brands from './components/Brands';
import WhyChooseUs from './components/WhyChooseUs';
import Offers from './components/Offers';
import BestSellers from './components/BestSellers';
import EmiCalculator from './components/EmiCalculator';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import BackToTop from './components/BackToTop';
import { Product } from './types';

export default function App() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductModal = () => {
    setSelectedProduct(null);
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-sky-500 selection:text-white font-sans antialiased">
      {/* Translucent navigation header with product catalog searching capabilities */}
      <Header 
        onSearch={handleSearchChange} 
        onSelectProduct={handleSelectProduct}
        searchQuery={searchQuery}
      />

      <main>
        {/* Hero Banner with dual CTAs and Google Local reviews assurance */}
        <Hero />

        {/* 11 brand logos with customized dealership alignments */}
        <Brands />

        {/* Categories Grid that syncs selection with the Best Sellers filter */}
        <Categories 
          onSelectCategory={handleSelectCategory}
          activeCategory={activeCategory}
        />

        {/* Promotional Offers with live-updating custom ticking countdown clock */}
        <Offers onSelectCategory={handleSelectCategory} />

        {/* Catalog collection with dual filters (Category + Keyword search) */}
        <BestSellers 
          onSelectProduct={handleSelectProduct}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />

        {/* Interactive downpayment/tenure finance calculator & EMI partners lists */}
        <EmiCalculator />

        {/* Why choose Janani enterprises - 8 core values */}
        <WhyChooseUs />

        {/* Showroom visual album with categorized lightbox gallery */}
        <Gallery />

        {/* Verified reviews from regional Kundapura families */}
        <Testimonials />

        {/* Contact details, business timings, Google maps, and localized inquiry form */}
        <Contact />
      </main>

      {/* Directory links footer */}
      <Footer />

      {/* Specifications details sheet overlay drawer modal */}
      <ProductModal 
        product={selectedProduct} 
        onClose={handleCloseProductModal} 
      />

      {/* Persistent Floating WhatsApp Help Button */}
      <FloatingWhatsapp />

      {/* Subtle Back to Top scroll helper */}
      <BackToTop />
    </div>
  );
}
