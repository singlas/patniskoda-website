import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Models from "@/components/sections/Models";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Gallery from "@/components/sections/Gallery";
import ContactForm from "@/components/sections/ContactForm";
import Location from "@/components/sections/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Models />
        <WhyChooseUs />
        <Gallery />
        <ContactForm />
        <Location />
      </main>
      <Footer />
    </>
  );
}
