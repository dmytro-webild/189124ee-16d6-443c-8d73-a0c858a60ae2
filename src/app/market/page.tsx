"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";
import { TrendingUp, Home, BarChart3, Clock } from "lucide-react";

export default function MarketPage() {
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

      <div id="market-primary" data-section="market-primary">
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

      <div id="market-secondary" data-section="market-secondary">
        <MetricCardThree
          title="Neighborhood Performance Metrics"
          description="Explore key performance indicators for popular Toronto neighborhoods and surrounding areas."
          tag="Neighborhood Stats"
          metrics={[
            { id: "5", icon: TrendingUp, title: "Rosedale Growth", value: "+12.3% YoY" },
            { id: "6", icon: Home, title: "Downtown Inventory", value: "450+ Units" },
            { id: "7", icon: BarChart3, title: "Yorkville Premium", value: "$1.2M Avg" },
            { id: "8", icon: Clock, title: "King West Demand", value: "3 Days Avg" },
          ]}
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