"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Listings", id: "/listings" },
    { name: "Market", id: "/market" },
    { name: "Pre-Construction", id: "/preconstruction" },
    { name: "About", id: "/about" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Buy", href: "/listings" },
        { label: "Sell", href: "/contact" },
        { label: "Invest", href: "/market" },
        { label: "Pre-Construction", href: "/preconstruction" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About", href: "/about" },
        { label: "Our Team", href: "/about" },
        { label: "Market Insights", href: "/market" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Connect",
      items: [
        { label: "Facebook", href: "https://facebook.com" },
        { label: "Instagram", href: "https://instagram.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Email", href: "mailto:info@davidazizirealty.com" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Blog", href: "#" },
        { label: "Buying Guide", href: "#" },
        { label: "Selling Guide", href: "#" },
        { label: "FAQ", href: "#" },
      ],
    },
  ];

  const handleContactSubmit = (data: Record<string, string>) => {
    console.log("Contact form submitted:", data);
  };

  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="outline"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={navItems}
          brandName="David Azizi Realty"
          button={{ text: "Contact Me", href: "/contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get In Touch"
          description="Ready to explore your real estate options? Contact David Azizi today for a personalized consultation. Whether you're buying, selling, or investing, we're here to guide you through every step."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "propertyInterest", type: "text", placeholder: "Property Type or Interest", required: false },
          ]}
          textarea={{ name: "message", placeholder: "Tell us about your real estate needs and timeline...", rows: 5, required: true }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/modern-office-meeting-room-with-city-view_9975-23238.jpg"
          imageAlt="Real estate office consultation space"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Inquiry"
          onSubmit={handleContactSubmit}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="David Azizi Realty"
          columns={footerColumns}
          copyrightText="© 2025 David Azizi Realty. All rights reserved. Licensed Real Estate Professional - Ontario Real Estate Commission."
        />
      </div>
    </ThemeProvider>
  );
}