import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import TargetAudience from "@/sections/TargetAudience";
import WhyChooseUs from "@/sections/WhyChooseUs";
import About from "@/sections/About";
import ContactForm from "@/sections/ContactForm";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <Services />
      <TargetAudience />
      <WhyChooseUs />
      <About />
          {/* ContactForm temporarily disabled due to Turnstile integration issues */}
          {/* <ContactForm /> */}
      <Footer />
    </main>
  );
}
