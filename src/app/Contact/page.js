import Navbar from "@/components/Navbar";
import ContactPage from "@/components/ContactSection";
import Footer from "@/components/Footer";
export default function Menu() {
  return (
    <main className="bg-brand-dark min-h-screen">
      <Navbar />

      {/* Offset for fixed navbar */}
      <div className="pt-20">
        <ContactPage />
      </div>
      <Footer />
    </main>
  );
}