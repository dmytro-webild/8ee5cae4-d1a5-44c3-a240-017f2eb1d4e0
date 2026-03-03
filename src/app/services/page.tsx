"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Sparkles } from "lucide-react";

export default function ServicesPage() {
  const navItems = [
    { name: "Services", id: "/services" },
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

      <div id="services-detail" data-section="services-detail">
        <FeatureCardSix
          title="Comprehensive Web Design & SEO Solutions"
          description="We deliver end-to-end digital services designed to transform your online presence and drive measurable business results."
          tag="Solutions"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Custom Web Design",
              description: "We create stunning, responsive websites that reflect your brand identity and engage your audience. Every pixel is designed with your users in mind.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-visual-representation-of-the-web-desig-1772524542971-a4813c31.png?_wi=2",
            },
            {
              id: 2,
              title: "SEO Optimization",
              description: "Our proven SEO strategies improve your search rankings, increase organic traffic, and deliver measurable results that impact your bottom line.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/an-seo-analytics-dashboard-showing-searc-1772524543306-ab232ebf.png?_wi=2",
            },
            {
              id: 3,
              title: "Performance & Speed",
              description: "We optimize every website for lightning-fast loading times and seamless performance across all devices, improving user experience and rankings.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-visualization-of-website-performance-o-1772524544071-a481f1e3.png?_wi=2",
            },
          ]}
          buttons={[{ text: "Get Started", href: "/contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="service-metrics" data-section="service-metrics">
        <MetricCardFourteen
          title="Results-Driven Approach"
          tag="Performance Metrics"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "300%",
              description: "Average increase in organic traffic for our clients within the first year of implementation.",
            },
            {
              id: "2",
              value: "2.5x",
              description: "Average conversion rate improvement through our custom web design and optimization strategies.",
            },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-services" data-section="contact">
        <ContactText
          text="Ready to elevate your digital presence? Let's discuss how our services can drive growth for your business."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Schedule Consultation", href: "/contact" },
            { text: "View Case Studies", href: "/portfolio" },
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