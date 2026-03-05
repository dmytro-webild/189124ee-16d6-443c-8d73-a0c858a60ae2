"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import MediaAbout from "@/components/sections/about/MediaAbout";
import TeamCardTen from "@/components/sections/team/TeamCardTen";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";

export default function AboutPage() {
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

      <div id="about-hero" data-section="about-hero">
        <MediaAbout
          title="Your Trusted GTA Real Estate Partner"
          description="With over 15 years of experience in the Greater Toronto Area real estate market, David Azizi specializes in helping clients navigate luxury properties, investment opportunities, and first-time home purchases. My commitment to excellence and client satisfaction has earned me recognition as one of the region's top real estate professionals."
          tag="About Me"
          buttons={[{ text: "Contact David", href: "/contact" }]}
          imageSrc="http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman-posing-near-office-building_1262-21023.jpg?_wi=2"
          imageAlt="David Azizi Real Estate Agent"
          useInvertedBackground={false}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTen
          title="Meet Our Expert Team"
          tag="Our Team"
          tagAnimation="slide-up"
          members={[
            {
              id: "1",
              name: "David Azizi",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=1",
              imageAlt: "David Azizi, Principal Real Estate Agent",
            },
            {
              id: "2",
              name: "Jennifer Walsh",
              imageSrc: "http://img.b2bpic.net/free-photo/positive-business-people-talking-holding-tablets-stairs_1262-20322.jpg",
              imageAlt: "Jennifer Walsh, Senior Sales Associate",
            },
            {
              id: "3",
              name: "Marcus Sterling",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=2",
              imageAlt: "Marcus Sterling, Investment Specialist",
            },
          ]}
          memberVariant="card"
          membersAnimation="slide-up"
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