"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Users } from "lucide-react";

export default function AboutPage() {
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

      <div id="about-detailed" data-section="about-detailed">
        <MetricSplitMediaAbout
          tag="About ProjectKoala"
          tagIcon={Users}
          tagAnimation="slide-up"
          title="Web Design & SEO Experts Dedicated to Your Success"
          description="ProjectKoala was founded with a mission to deliver exceptional digital solutions that drive real business results. Our team combines expertise in web design, user experience, and search engine optimization to create websites that not only look beautiful but also perform exceptionally well in search rankings and conversions. With over 8 years of industry experience, we've successfully completed 500+ projects for businesses of all sizes worldwide."
          metrics={[
            { value: "8+", title: "Years of Industry Experience" },
            { value: "150+", title: "Happy Clients Worldwide" },
          ]}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-team-of-web-designers-and-1772524542275-27451053.png?_wi=2"
          imageAlt="ProjectKoala team working together"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about-faq" data-section="about-faq">
        <FaqBase
          title="About Our Approach"
          description="Learn more about how we work and what makes ProjectKoala different."
          tag="Our Process"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "What is our core philosophy?",
              content: "We believe that great web design and SEO are not separate disciplines. We integrate them seamlessly to create digital experiences that are both beautiful and highly functional. Our philosophy centers on understanding your business goals and translating them into measurable results.",
            },
            {
              id: "2",
              title: "How do we ensure quality?",
              content: "Quality is built into every stage of our process. We conduct thorough testing, implement best practices, and continuously monitor performance. Our team stays updated with the latest industry standards and technologies to deliver cutting-edge solutions.",
            },
            {
              id: "3",
              title: "What makes ProjectKoala different?",
              content: "We combine world-class design with data-driven SEO strategy. Unlike many agencies that focus on vanity metrics, we measure what matters: your business growth. We're genuinely invested in your success and treat your goals as our own.",
            },
          ]}
        />
      </div>

      <div id="contact-about" data-section="contact">
        <ContactText
          text="Interested in partnering with ProjectKoala? Let's discuss how we can help your business achieve digital excellence."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Get in Touch", href: "/contact" },
            { text: "View Our Work", href: "/portfolio" },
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