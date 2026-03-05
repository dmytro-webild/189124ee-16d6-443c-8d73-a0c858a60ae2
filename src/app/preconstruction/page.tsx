"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";

export default function PreConstructionPage() {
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

      <div id="preconstruction-main" data-section="preconstruction-main">
        <ProductCardOne
          title="Upcoming Pre-Construction Projects"
          description="Invest early in premium pre-construction developments across the GTA. Secure your future in iconic residential communities."
          tag="Pre-Construction Opportunities"
          products={[
            {
              id: "1",
              name: "Waterfront Condos - Toronto Harbour",
              price: "From $650K",
              imageSrc: "http://img.b2bpic.net/free-photo/miami-beach-ocean-view_649448-234.jpg?_wi=1",
              imageAlt: "Waterfront condominium development",
            },
            {
              id: "2",
              name: "Downtown Core Luxury Residences",
              price: "From $850K",
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-reading-magazine-near-panoramic-window_7502-9287.jpg?_wi=1",
              imageAlt: "Downtown luxury residences",
            },
            {
              id: "3",
              name: "Markham Tech Hub Mixed-Use",
              price: "From $450K",
              imageSrc: "http://img.b2bpic.net/free-photo/vancouver-downtown-architecture-boat-with-water-reflections-dusk-panorama_649448-2636.jpg?_wi=1",
              imageAlt: "Markham mixed-use development",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="preconstruction-secondary" data-section="preconstruction-secondary">
        <ProductCardOne
          title="Featured Pre-Construction Opportunities"
          description="Discover exclusive early-bird pricing and VIP access to the most sought-after residential developments."
          tag="Early Access Projects"
          products={[
            {
              id: "4",
              name: "Riverside Towers - East Toronto",
              price: "From $550K",
              imageSrc: "http://img.b2bpic.net/free-photo/vancouver-downtown-architecture-boat-with-water-reflections-dusk-panorama_649448-2636.jpg?_wi=2",
              imageAlt: "Riverside Towers development",
            },
            {
              id: "5",
              name: "Midtown Modern - Avenue Road",
              price: "From $1.1M",
              imageSrc: "http://img.b2bpic.net/free-photo/miami-beach-ocean-view_649448-234.jpg?_wi=2",
              imageAlt: "Midtown Modern residences",
            },
            {
              id: "6",
              name: "Liberty Village Lofts - West End",
              price: "From $625K",
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-reading-magazine-near-panoramic-window_7502-9287.jpg?_wi=2",
              imageAlt: "Liberty Village Lofts development",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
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