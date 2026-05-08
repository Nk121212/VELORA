import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/sections/hero";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { CTASection } from "@/components/sections/cta";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      
      {/* Trusted By Section - Simple Marquee Placeholder */}
      <section className="py-12 border-y border-white/5 bg-white/[0.01]">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale">
            {["Adobe", "Google", "Framer", "Vercel", "Stripe"].map((brand) => (
              <span key={brand} className="text-xl font-bold tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <PortfolioGrid />
      <Services />
      <Testimonials />
      <Pricing />
      <FAQ />
      <BlogPreview />
      <CTASection />
      <Footer />
    </>
  );
}
