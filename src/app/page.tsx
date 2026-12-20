import AboutMe from "@/components/sections/about/about-me";
import AboutOverview from "@/components/sections/about/about-overview";
import { TimelineDemo } from "@/components/sections/home/timeline-demo";
import { SelectedWorks } from "@/components/sections/works/selected-works";
import ServicesSection from "@/components/sections/services/services-section";
import { HowIWorkSection } from "@/components/sections/home/how-i-work";
import { Testimonials } from "@/components/sections/home/testimonials";
import { BlogsSection } from "@/components/sections/blogs/blogs-section";
import CalBooking from "@/components/sections/home/cal-booking";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      {/* 1. Hero & Positioning */}
      <AboutMe />

      {/* 2. About, Education, Grouped Skills & Availability (#about) */}
      <AboutOverview />

      {/* 3. Experience & Craft (#craft) */}
      <TimelineDemo />

      {/* 4. Featured Projects (#works) */}
      <SelectedWorks />

      {/* 5. Focused Services (#services) */}
      <ServicesSection />

      {/* 6. How I Work (#how-i-work) */}
      <HowIWorkSection />

      {/* 7. Testimonials (renders nothing until verified quotes exist) */}
      <Testimonials />

      {/* 8. Technical Essays (#blogs) */}
      <BlogsSection />

      {/* 9. Contact (#contact) */}
      <CalBooking />
    </div>
  );
}
