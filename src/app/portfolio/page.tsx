"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Award } from "lucide-react";

export default function PortfolioPage() {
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

      <div id="case-studies" data-section="case-studies">
        <BlogCardOne
          title="Case Studies"
          description="Discover how we've helped businesses like yours achieve remarkable growth through strategic web design and SEO."
          tag="Portfolio"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          carouselMode="buttons"
          blogs={[
            {
              id: "1",
              category: "E-Commerce",
              title: "E-Commerce Growth: 300% Increase in Sales",
              excerpt: "How we redesigned and optimized an online store to achieve significant revenue growth through improved UX and SEO.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-mockup-of-an-e-commerce-website-showin-1772524544760-fbcd762c.png",
              imageAlt: "E-commerce success case study",
              authorName: "John Chen",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-male-web-de-1772524541747-722baba8.png",
              date: "Mar 15, 2024",
            },
            {
              id: "2",
              category: "B2B Services",
              title: "Lead Generation: 250% More Qualified Leads",
              excerpt: "Transforming a B2B service website into a lead generation machine with strategic content and technical SEO.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-b2b-saas-website-interface-showing-pro-1772524542949-241efe41.png",
              imageAlt: "B2B lead generation case study",
              authorName: "Emma Rodriguez",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-female-seo--1772524541262-7ebc7dd8.png",
              date: "Feb 28, 2024",
            },
            {
              id: "3",
              category: "Local Business",
              title: "Local SEO: Top Rankings in All Service Areas",
              excerpt: "Strategic local SEO campaign that brought a service-based business to the top of search results across multiple locations.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-local-business-website-showing-local-s-1772524543465-0b36d6d3.png",
              imageAlt: "Local SEO success case study",
              authorName: "Michael Park",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUfw3w0IXHUH2ShdWc3nLNlDd/a-professional-headshot-of-a-male-digita-1772524541294-af271e8b.png",
              date: "Feb 10, 2024",
            },
          ]}
        />
      </div>

      <div id="contact-section" data-section="contact">
        <ContactText
          text="Impressed by our case studies? Let's discuss how we can deliver similar results for your business."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Start a Project", href: "/contact" },
            { text: "Book a Consultation", href: "https://calendly.com" },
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