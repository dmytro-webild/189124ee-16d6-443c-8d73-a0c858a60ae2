"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroLogo from "@/components/sections/hero/HeroLogo";
import MediaAbout from "@/components/sections/about/MediaAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";
import { TrendingUp, Home, BarChart3, Clock } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="David Azizi"
          description="Premium Real Estate Services in the Greater Toronto Area. Expert guidance for buying, selling, and investing in luxury properties."
          buttons={[
            { text: "View Listings", href: "/listings" },
            { text: "Schedule Consultation", href: "/contact" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694117.jpg"
          imageAlt="Luxury GTA real estate property"
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Your Trusted GTA Real Estate Partner"
          description="With over 15 years of experience in the Greater Toronto Area real estate market, David Azizi specializes in helping clients navigate luxury properties, investment opportunities, and first-time home purchases. My commitment to excellence and client satisfaction has earned me recognition as one of the region's top real estate professionals."
          tag="About Me"
          buttons={[{ text: "Learn More", href: "/about" }]}
          imageSrc="http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman-posing-near-office-building_1262-21023.jpg?_wi=1"
          imageAlt="David Azizi Real Estate Agent"
          useInvertedBackground={false}
        />
      </div>

      <div id="market" data-section="market">
        <MetricCardThree
          title="GTA Market Intelligence"
          description="Stay informed with the latest real estate market trends, statistics, and insights for the Greater Toronto Area."
          tag="Market Insights"
          metrics={[
            { id: "1", icon: TrendingUp, title: "Avg. Sale Price", value: "$875K+" },
            { id: "2", icon: Home, title: "Active Listings", value: "2,300+" },
            { id: "3", icon: BarChart3, title: "Market Growth", value: "8.5% YoY" },
            { id: "4", icon: Clock, title: "Avg. Days on Market", value: "21 Days" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="listings" data-section="listings">
        <ProductCardOne
          title="Current Featured Listings"
          description="Explore our carefully curated selection of premium properties available in the GTA. Each listing represents exceptional value and investment potential."
          tag="Exclusive Properties"
          products={[
            {
              id: "1",
              name: "Luxury Penthouse - Downtown Toronto",
              price: "$2.45M",
              imageSrc: "http://img.b2bpic.net/free-photo/family-is-resting-windowsill-bed_651396-2780.jpg?_wi=1",
              imageAlt: "Downtown Toronto luxury penthouse",
            },
            {
              id: "2",
              name: "Contemporary Estate - Rosedale",
              price: "$1.89M",
              imageSrc: "http://img.b2bpic.net/free-photo/swimming-pool-beach-luxury-hotel-type-entertainment-complex-amara-dolce-vita-luxury-hotel-resort-tekirova-kemer-turkey_146671-18719.jpg?_wi=1",
              imageAlt: "Rosedale contemporary estate home",
            },
            {
              id: "3",
              name: "Modern Townhouse - King West",
              price: "$1.25M",
              imageSrc: "http://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111483.jpg?_wi=1",
              imageAlt: "King West modern townhouse",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Client Success Stories"
          description="Read what satisfied clients say about their experience working with David Azizi Real Estate."
          tag="Testimonials"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson, Luxury Home Buyer",
              date: "Date: 15 November 2024",
              title: "Exceptional service and expertise!",
              quote:
                "David's professionalism and market knowledge helped us find our dream home in Rosedale. The entire process was smooth and transparent. Highly recommended!",
              tag: "Home Purchase",
              avatarSrc: "http://img.b2bpic.net/free-photo/handshake-after-successful-deal-couple-female-signing-contract-vertical_1163-4186.jpg",
              avatarAlt: "Sarah Johnson",
              imageSrc: "http://img.b2bpic.net/free-photo/handshake-after-successful-deal-couple-female-signing-contract-vertical_1163-4186.jpg?_wi=1",
            },
            {
              id: "2",
              name: "Michael Chen, Investment Property",
              date: "Date: 08 October 2024",
              title: "Stellar investment guidance",
              quote:
                "Working with David on my investment property was fantastic. His market insights and negotiation skills resulted in an excellent ROI. A true professional!",
              tag: "Investment Sale",
              avatarSrc: "http://img.b2bpic.net/free-photo/young-happy-real-estate-agent-giving-house-keys-couple-who-is-buying-new-home_637285-6091.jpg",
              avatarAlt: "Michael Chen",
              imageSrc: "http://img.b2bpic.net/free-photo/young-happy-real-estate-agent-giving-house-keys-couple-who-is-buying-new-home_637285-6091.jpg",
            },
            {
              id: "3",
              name: "Lisa Rodriguez, First-Time Buyer",
              date: "Date: 22 September 2024",
              title: "Made buying our first home stress-free",
              quote:
                "As first-time buyers, we were nervous. David walked us through every step with patience and expertise. We couldn't have asked for a better guide!",
              tag: "First-Time Purchase",
              avatarSrc: "http://img.b2bpic.net/free-photo/young-man-with-keys-just-bought-new-appartment_1303-28900.jpg",
              avatarAlt: "Lisa Rodriguez",
              imageSrc: "http://img.b2bpic.net/free-photo/young-man-with-keys-just-bought-new-appartment_1303-28900.jpg?_wi=1",
            },
            {
              id: "4",
              name: "David Kim, Property Sale",
              date: "Date: 30 August 2024",
              title: "Top-notch market expertise",
              quote:
                "David's strategic approach to selling our property resulted in multiple competitive offers. His professionalism and dedication are outstanding.",
              tag: "Home Sale",
              avatarSrc: "http://img.b2bpic.net/free-photo/young-man-showing-new-apartment-his-surprised-happy-girlfriend_74855-10258.jpg",
              avatarAlt: "David Kim",
              imageSrc: "http://img.b2bpic.net/free-photo/young-man-showing-new-apartment-his-surprised-happy-girlfriend_74855-10258.jpg",
            },
            {
              id: "5",
              name: "Amanda Foster, Executive Relocation",
              date: "Date: 15 July 2024",
              title: "Perfect relocation experience",
              quote:
                "Relocating to Toronto was daunting, but David made finding our new home effortless. His attention to detail and client care are exceptional.",
              tag: "Relocation",
              avatarSrc: "http://img.b2bpic.net/free-photo/young-man-with-keys-just-bought-new-appartment_1303-28900.jpg",
              avatarAlt: "Amanda Foster",
              imageSrc: "http://img.b2bpic.net/free-photo/young-man-with-keys-just-bought-new-appartment_1303-28900.jpg?_wi=2",
            },
            {
              id: "6",
              name: "Jennifer & Tom Bradley, Estate Purchase",
              date: "Date: 12 June 2024",
              title: "Outstanding luxury property service",
              quote:
                "David's expertise in luxury real estate is unmatched. He understood our vision perfectly and delivered beyond our expectations. Absolutely thrilled!",
              tag: "Luxury Estate",
              avatarSrc: "http://img.b2bpic.net/free-photo/handshake-after-successful-deal-couple-female-signing-contract-vertical_1163-4186.jpg",
              avatarAlt: "Jennifer & Tom Bradley",
              imageSrc: "http://img.b2bpic.net/free-photo/handshake-after-successful-deal-couple-female-signing-contract-vertical_1163-4186.jpg?_wi=2",
            },
          ]}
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