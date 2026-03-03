"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { HelpCircle } from "lucide-react";

export default function FaqPage() {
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

      <div id="faq-main" data-section="faq-main">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our web design and SEO services."
          tag="FAQ"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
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
            {
              id: "4",
              title: "What is your pricing model?",
              content: "We offer customized pricing based on your specific needs. After understanding your goals and requirements, we provide a transparent quote with no hidden fees.",
            },
            {
              id: "5",
              title: "Can you help improve my existing website's SEO?",
              content: "Absolutely! Our SEO audit process identifies opportunities on your current site. We'll provide recommendations and implement improvements to boost your rankings.",
            },
            {
              id: "6",
              title: "What makes ProjectKoala different from other agencies?",
              content: "We combine world-class design with data-driven SEO strategy. Our team genuinely cares about your success and we measure everything that matters.",
            },
          ]}
        />
      </div>

      <div id="contact-faq-page" data-section="contact-faq-page">
        <ContactText
          text="Didn't find the answer you were looking for? Get in touch with our team directly."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Contact Us", href: "/contact" },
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