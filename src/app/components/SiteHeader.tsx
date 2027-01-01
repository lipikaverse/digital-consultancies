
"use client";

import Link from "next/link";
import { useState } from "react";
import BrandLogo from "./BrandLogo";

const serviceLinks = [
  {
    number: "01",
    icon: "🛍️",
    title: "E-commerce Account Management",
    description: "Amazon, Flipkart, Meesho, Myntra & more",
    href: "/services/ecommerce-management",
    theme: "lavender",
  },
  {
    number: "02",
    icon: "⚡",
    title: "Quick Commerce Management",
    description: "Blinkit, Instamart and quick commerce platforms",
    href: "/services/quick-commerce",
    theme: "blush",
  },
  {
    number: "03",
    icon: "📣",
    title: "Digital Marketing & Ads",
    description: "Reach the right audience and grow",
    href: "/services/digital-marketing",
    theme: "blue",
  },
  {
    number: "04",
    icon: "💻",
    title: "Website Development",
    description: "Professional websites for your business",
    href: "/services/website-development",
    theme: "champagne",
  },
  {
    number: "05",
    icon: "📱",
    title: "Android & iOS App Development",
    description: "Custom mobile applications for your business",
    href: "/services/app-development",
    theme: "soft-lavender",
  },
  {
    number: "06",
    icon: "🎨",
    title: "SEO & Graphics",
    description: "Improve visibility and brand identity",
    href: "/services/seo-graphics",
    theme: "soft-blue",
  },
  {
    number: "07",
    icon: "🎬",
    title: "Video Graphics & Editing",
    description:
      "Promotional videos, reels, motion graphics and creative editing",
    href: "/services/video-graphics",
    theme: "blush",
  },
  {
    number: "08",
    icon: "📦",
    title: "Bulk & Manufacturing Products",
    description: "Bulk sourcing and category enquiries",
    href: "/services/bulk-products",
    theme: "champagne",
  },
  {
    number: "09",
    icon: "📑",
    title: "Tax & Compliance Support",
    description: "Documentation and business support",
    href: "/services/tax-support",
    theme: "soft-blue",
  },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const toggleServices = () => {
    setServicesOpen((current) => !current);
  };

  return (
    <header className="dc-header">
      <div className="dc-header-inner">
        <div className="dc-header-logo" onClick={closeMenu}>
          <BrandLogo />
        </div>

        <button
          type="button"
          className={`dc-mobile-toggle ${
            menuOpen ? "dc-menu-active" : ""
          }`}
          onClick={() => {
            setMenuOpen((current) => !current);
            setServicesOpen(false);
          }}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`dc-navigation ${
            menuOpen ? "dc-navigation-open" : ""
          }`}
        >
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>

          <Link href="/#about" onClick={closeMenu}>
            About
          </Link>

          <div
            className={`dc-services-dropdown ${
              servicesOpen ? "dc-services-open" : ""
            }`}
            onMouseEnter={() => {
              if (window.matchMedia("(min-width: 901px)").matches) {
                setServicesOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia("(min-width: 901px)").matches) {
                setServicesOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="dc-services-trigger"
              onClick={toggleServices}
              aria-expanded={servicesOpen}
              aria-controls="dc-services-panel"
            >
              Services
              <span className="dc-chevron">⌄</span>
            </button>

            <div
              className="dc-services-menu"
              id="dc-services-panel"
              aria-hidden={!servicesOpen}
            >
              <div className="dc-services-menu-heading">
                <span className="dc-menu-eyebrow">WHAT WE DO</span>
                <h3>Services designed for your growth</h3>
                <p>
                  Explore our business solutions and find the right support
                  for your next step.
                </p>
              </div>

              <div className="dc-services-grid">
                {serviceLinks.map((service) => (
                  <Link
                    href={service.href}
                    className={`dc-service-link dc-service-${service.theme}`}
                    key={service.number}
                    onClick={closeMenu}
                    tabIndex={servicesOpen ? 0 : -1}
                  >
                    <span className="dc-service-icon">
                      {service.icon}
                    </span>

                    <span className="dc-service-content">
                      <span className="dc-service-number">
                        {service.number}
                      </span>
                      <strong>{service.title}</strong>
                      <small>{service.description}</small>
                    </span>

                    <span className="dc-service-arrow">↗</span>
                  </Link>
                ))}
              </div>

              <Link
                href="/#services"
                className="dc-all-services-link"
                onClick={closeMenu}
                tabIndex={servicesOpen ? 0 : -1}
              >
                Explore all services <span>→</span>
              </Link>
            </div>
          </div>

          <Link href="/#leadership" onClick={closeMenu}>
            Leadership
          </Link>

          <Link href="/#team" onClick={closeMenu}>
            Our Team
          </Link>

          {/* CLIENT REVIEWS */}
          <Link href="/client-reviews" onClick={closeMenu}>
            Client Reviews
          </Link>

          <Link
            href="/contact"
            className="dc-header-cta"
            onClick={closeMenu}
          >
            Let&apos;s Talk <span>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
