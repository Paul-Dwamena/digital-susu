import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import CustomerStories from "../components/Testimonials";
import Features from "../components/Features";
import WhoIsItFor from "../components/Users";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";


export default function LandingPage() {


  return (
   <div className="relative flex flex-col">
  <Navbar />

  {/* Add top padding to offset fixed navbar */}
  <main className="flex-1">
    <Hero />
    <HowItWorks />
     <Features />
    <WhoIsItFor />
    <CustomerStories />
    <FAQ />
    <Footer />
  </main>
</div>


  );
}
