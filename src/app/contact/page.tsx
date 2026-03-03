"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactText from "@/components/sections/contact/ContactText";
import FaqBase from "@/components/sections/faq/FaqBase";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function ContactPage() {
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

      <div id="contact-main" data-section="contact-main">
        <ContactText
          text="Ready to transform your digital presence? Let's create something extraordinary together. Contact ProjectKoala today to discuss your web design and SEO goals."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Schedule a Call", href: "https://calendly.com" },
            { text: "Send an Email", href: "mailto:hello@projectkoala.com" },
          ]}
        />
      </div>

      <div id="contact-faq" data-section="contact-faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our web design and SEO services."
          tag="FAQ"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "How long does a typical web design project take?",
              content: "Most web design projects take 8-12 weeks from initial consultation to launch, depending on complexity and scope. We work collaboratively throughout the process to ensure your vision is realized.",
            },
            {
              id: "2",
              title: "How soon will I see results from SEO?",
              content: "SEO is a long-term strategy. While some improvements may appear within 6-8 weeks, significant results typically materialize within 3-6 months as search engines index and rank your content.",
            },
            {
              id: "3",
              title: "Do you provide ongoing maintenance and support?",
              content: "Yes! We offer ongoing maintenance, hosting, and support packages to keep your website secure, fast, and up-to-date. Our team is always available to help.",
            },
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