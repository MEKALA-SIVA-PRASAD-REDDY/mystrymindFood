import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import MenuCategories from '@/components/MenuCategories';
import Bestsellers from '@/components/Bestsellers';
import Rewards from '@/components/Rewards';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-brand-dark min-h-screen">
      <Navbar />
      <Hero />

      <div className="max-w-7xl mx-auto px-4">
        <Features />
        <MenuCategories />
        <Bestsellers />
        <Testimonials />
        <Rewards />
      </div>

      <Footer />
    </main>
  );
}
