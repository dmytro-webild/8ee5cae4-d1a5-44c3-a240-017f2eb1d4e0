"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Zap, Users, Sparkles } from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Services", id: "services-section" },
    { name: "Portfolio", id: "/portfolio" },
    { name: "About", id: "/about" },
    { name: "FAQ", id: "/faq" },
    { name: "Contact", id: "/contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmallSizeLargeTitles"
      background="fluid"
      cardStyle="subtle-shadow"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="ProjectKoala" navItems={navItems} />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Transform Your Digital Presence with Strategic Web Design & SEO"
          description="ProjectKoala combines cutting-edge web design with data-driven SEO strategies to help your business rank higher, convert more visitors, and dominate your market."
          tag="Web Design & SEO Agency"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          kpis={[
            { value: "500+", label: "Projects Completed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "10x", label: "Average ROI Increase" },
          ]}
          enableKpiAnimation={true}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-modern-clean-web-design-and-analytics--1772524543814-04734a53.png"
          imageAlt="Web design and SEO dashboard"
          mediaAnimation="blur-reveal"
          imagePosition="right"
          buttons={[
            { text: "Start Your Project", href: "/contact" },
            { text: "View Portfolio", href: "/portfolio" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="About Us"
          tagIcon={Users}
          tagAnimation="slide-up"
          title="Web Design & SEO Experts Dedicated to Your Success"
          description="ProjectKoala was founded with a mission to deliver exceptional digital solutions that drive real business results. Our team combines expertise in web design, user experience, and search engine optimization to create websites that not only look beautiful but also perform exceptionally well in search rankings and conversions."
          metrics={[
            { value: "8+", title: "Years of Industry Experience" },
            { value: "150+", title: "Happy Clients Worldwide" },
            { value: "3.2s", title: "Average Page Load Improvement" },
            { value: "45+", title: "Keyword Rankings Achieved" },
          ]}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-team-of-web-designers-and-1772524542275-27451053.png?_wi=1"
          imageAlt="ProjectKoala team working together"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="services-section" data-section="services">
        <FeatureCardSix
          title="Our Services"
          description="From concept to launch, we provide comprehensive web design and SEO services tailored to your business needs."
          tag="Solutions"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Custom Web Design",              description: "We create stunning, responsive websites that reflect your brand identity and engage your audience. Every pixel is designed with your users in mind.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-visual-representation-of-the-web-desig-1772524542971-a4813c31.png?_wi=1"},
            {
              id: 2,
              title: "SEO Optimization",              description: "Our proven SEO strategies improve your search rankings, increase organic traffic, and deliver measurable results that impact your bottom line.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/an-seo-analytics-dashboard-showing-searc-1772524543306-ab232ebf.png?_wi=1"},
            {
              id: 3,
              title: "Performance & Speed",              description: "We optimize every website for lightning-fast loading times and seamless performance across all devices, improving user experience and rankings.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-visualization-of-website-performance-o-1772524544071-a481f1e3.png?_wi=1"},
            {
              id: 4,
              title: "Content Strategy",              description: "Strategic content creation that resonates with your audience, establishes authority, and drives meaningful engagement and conversions.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-creative-content-creation-workspace-sh-1772524543137-7446d288.png"},
          ]}
          buttons={[{ text: "Learn More", href: "/services" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="ProjectKoala transformed our online presence completely. Our website is now not only beautiful but ranks on page one for our most important keywords. The increase in qualified leads has been remarkable."
          rating={5}
          author="Sarah Mitchell, CEO of TechVenture"
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-confident-b-1772524541452-292001bd.png",              alt: "Sarah Mitchell"},
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-male-entrep-1772524542136-3987f537.png",              alt: "Client 2"},
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-diverse-wom-1772524541510-e6d50944.png",              alt: "Client 3"},
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-male-busine-1772524541218-7fe3c509.png",              alt: "Client 4"},
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Proven Results That Drive Business Growth"
          tag="Our Impact"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",              value: "500+",              description: "Successful projects completed for businesses of all sizes across various industries."},
            {
              id: "2",              value: "10x",              description: "Average ROI increase within the first 6 months of our strategic web design and SEO implementation."},
            {
              id: "3",              value: "3.2s",              description: "Average page load improvement through advanced performance optimization and technical SEO."},
            {
              id: "4",              value: "45+",              description: "Total keyword rankings achieved in top 10 search results for our clients across all campaigns."},
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your digital presence? Let's create something extraordinary together. Contact ProjectKoala today to discuss your web design and SEO goals."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Get Started", href: "/contact" },
            { text: "Schedule a Call", href: "https://calendly.com" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="ProjectKoala"
          leftLink={{ text: "Privacy Policy", href: "/privacy" }}
          rightLink={{ text: "Terms of Service", href: "/terms" }}
        />
      </div>
    </ThemeProvider>
  );
}
