
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import BrandLogo from "./components/BrandLogo";

const WHATSAPP_NUMBER = "919625878336";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

type Service = {
  number: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  image: string;
  points: string[];
};

type FAQ = {
  question: string;
  answer: string;
};

type CmsRecord = {
  title: string;
  content: string;
};

type CmsData = Record<string, CmsRecord>;

type HomeHero = {
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  description?: string;
};

type HomeAbout = {
  heading?: string;
  paragraphs?: string[];
};

type HomeGrowth = {
  heading?: string;
  description?: string;
  items?: string[];
};

type HomeServices = Service[];

const services: Service[] = [
  {
    number: "01",
    icon: "🛍️",
    title: "E-commerce Account Management",
    description: "Build, manage and improve your marketplace presence with organised day-to-day account support.",
    href: "/services/ecommerce-management",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Amazon & Flipkart seller account setup",
      "Product listings & catalogue management",
      "Pricing, offers & inventory coordination",
      "Orders, returns & account health support",
    ],
  },
  {
    number: "02",
    icon: "⚡",
    title: "Quick Commerce Management",
    description: "Strengthen your brand's presence across quick commerce and food delivery platforms with organised account and catalogue support.",
    href: "/services/quick-commerce",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Blinkit & Swiggy Instamart support",
      "Swiggy & Zomato platform management",
      "Product listings, menus & catalogue updates",
      "Pricing, offers & inventory coordination",
    ],
  },
  {
    number: "03",
    icon: "📈",
    title: "Digital Marketing & Ads",
    description: "Reach the right audience through thoughtful digital campaigns and performance-focused marketing.",
    href: "/services/digital-marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Google Ads & search campaigns",
      "Instagram and Facebook advertising",
      "Marketplace advertising support",
      "Email marketing campaigns",
    ],
  },
  {
    number: "04",
    icon: "💻",
    title: "Website Development",
    description: "Create a professional digital home for your business with modern, responsive website experiences.",
    href: "/services/website-development",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Business and portfolio websites",
      "E-commerce website development",
      "Landing pages for campaigns",
      "Responsive and mobile-friendly layouts",
    ],
  },
  {
    number: "05",
    icon: "📱",
    title: "Android & iOS App Development",
    description: "Turn your business idea into a functional mobile experience with thoughtfully designed Android and iOS applications.",
    href: "/services/app-development",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Android mobile application development",
      "iOS app development",
      "Cross-platform application solutions",
      "App UI/UX, testing and maintenance",
    ],
  },
  {
    number: "06",
    icon: "🎨",
    title: "SEO & Graphics",
    description: "Improve online discoverability and create visual content that communicates your brand clearly.",
    href: "/services/seo-graphics",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Website and marketplace SEO",
      "Product images and infographics",
      "Social media creatives",
      "SEO titles and descriptions",
    ],
  },
  {
    number: "07",
    icon: "🎬",
    title: "Video Graphics & Editing",
    description: "Creative video editing, promotional videos, reels, shorts and motion graphics to make your brand stand out.",
    href: "/services/video-graphics",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Promotional & brand videos",
      "Instagram Reels & YouTube Shorts",
      "Product showcase videos",
      "Motion graphics & animation",
    ],
  },
  {
    number: "08",
    icon: "📦",
    title: "Bulk & Manufacturing Products",
    description: "Explore product categories for bulk sourcing, manufacturing and business enquiries.",
    href: "/services/bulk-products",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000&auto=format&fit=crop&q=85",
    points: [
      "Garments and fashion",
      "Footwear, home and kitchen",
      "Beauty and personal care",
      "Electronics accessories and general trading",
    ],
  },
  {
    number: "09",
    icon: "📋",
    title: "Tax & Compliance Support",
    description: "Get organised support with business documentation, GST-related work and compliance requirements.",
    href: "/services/tax-support",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&auto=format&fit=crop&q=85",
    points: [
      "GST support and filing assistance",
      "Tax-related documentation",
      "Business invoicing support",
      "Seller documentation and compliance",
    ],
  },
];

const growthItems = [
  "Monthly sales and orders report",
  "Top-performing and slow-moving product review",
  "Price and offer optimisation",
  "Product listing keyword updates",
  "Account health warnings and issue tracking",
  "Next-month growth action plan",
];

const faqs: FAQ[] = [
  {
    question: "What services does Digital Consultancies provide?",
    answer: "We provide e-commerce account management, quick commerce management, digital marketing and advertising, website development, Android and iOS app development, SEO and graphics, video editing, bulk product enquiries, and tax and compliance support.",
  },
  {
    question: "Which quick commerce platforms do you support?",
    answer: "We provide support related to Blinkit, Swiggy Instamart, Swiggy and Zomato, including platform onboarding guidance, catalogue or menu management, pricing and promotional coordination.",
  },
  {
    question: "Do you develop both Android and iOS applications?",
    answer: "Yes. We can discuss Android applications, iOS applications and cross-platform mobile app requirements based on your business idea, features and target audience.",
  },
  {
    question: "Can I choose only one service?",
    answer: "Absolutely. You can choose an individual service or discuss multiple requirements with our team.",
  },
  {
    question: "Do you work with new businesses?",
    answer: "Yes. We can discuss requirements for new businesses as well as businesses looking to improve their existing digital operations.",
  },
  {
    question: "How can I enquire about bulk products?",
    answer: "Visit our Bulk & Manufacturing Products section, explore the categories and contact us with your product and quantity requirements. We handle category enquiries rather than displaying a public product catalogue.",
  },
  {
    question: "How can I get started?",
    answer: "Use the WhatsApp enquiry button to tell us about your business and the service you need. Our team can discuss the next steps with you.",
  },
];

function parseCmsContent<T>(
  cmsData: CmsData,
  key: string
): T | null {
  const record = cmsData[key];

  if (!record?.content) return null;

  try {
    return JSON.parse(record.content) as T;
  } catch {
    return null;
  }
}

function isValidServices(value: unknown): value is HomeServices {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.every((service) => {
    return (
      service &&
      typeof service.number === "string" &&
      typeof service.icon === "string" &&
      typeof service.title === "string" &&
      typeof service.description === "string" &&
      typeof service.href === "string" &&
      service.href.startsWith("/") &&
      !service.href.startsWith("//") &&
      typeof service.image === "string" &&
      (service.image.startsWith("https://") ||
        service.image.startsWith("/")) &&
      Array.isArray(service.points) &&
      service.points.every((point: unknown) => typeof point === "string")
    );
  });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cmsData, setCmsData] = useState<CmsData>({});

  useEffect(() => {
    let active = true;

    async function loadHomepageContent() {
      try {
        const response = await fetch("/api/public/homepage", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const result: {
          success?: boolean;
          data?: CmsData;
        } = await response.json();

        if (active && result.success && result.data) {
          setCmsData(result.data);
        }
      } catch (error) {
        console.error("Could not load homepage CMS content:", error);
      }
    }

    void loadHomepageContent();

    return () => {
      active = false;
    };
  }, []);

  const heroCms = parseCmsContent<HomeHero>(
    cmsData,
    "homepage.hero"
  );

  const aboutCms = parseCmsContent<HomeAbout>(
    cmsData,
    "homepage.about"
  );

  const growthCms = parseCmsContent<HomeGrowth>(
    cmsData,
    "homepage.growth"
  );

  const cmsServices = parseCmsContent<HomeServices>(
    cmsData,
    "homepage.services"
  );

  const cmsFaqs = parseCmsContent<FAQ[]>(
    cmsData,
    "homepage.faqs"
  );

  const displayedServices = isValidServices(cmsServices)
    ? cmsServices
    : services;

  const displayedGrowthItems =
    Array.isArray(growthCms?.items) &&
    growthCms.items.length > 0 &&
    growthCms.items.every((item) => typeof item === "string")
      ? growthCms.items
      : growthItems;

  const displayedFaqs =
    Array.isArray(cmsFaqs) &&
    cmsFaqs.length > 0 &&
    cmsFaqs.every(
      (faq) =>
        faq &&
        typeof faq.question === "string" &&
        typeof faq.answer === "string"
    )
      ? cmsFaqs
      : faqs;

  const validAboutParagraphs =
    Array.isArray(aboutCms?.paragraphs) &&
    aboutCms.paragraphs.length === 3 &&
    aboutCms.paragraphs.every(
      (paragraph) => typeof paragraph === "string"
    );

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <main>
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="container nav-container">
          <div className="brand-link">
            <BrandLogo />
          </div>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setServicesOpen(false);
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" onClick={closeMenu}>About</Link>

            <div
              className={`nav-services-dropdown ${servicesOpen ? "dropdown-open" : ""}`}
              onMouseEnter={() => {
                if (typeof window !== "undefined" && window.innerWidth > 900) {
                  setServicesOpen(true);
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== "undefined" && window.innerWidth > 900) {
                  setServicesOpen(false);
                }
              }}
            >
              <button
                type="button"
                className="nav-services-trigger"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services <span className="nav-dropdown-arrow">⌄</span>
              </button>

              <div className="nav-services-menu">
                <div className="nav-dropdown-heading">
                  <span>WHAT WE OFFER</span>
                  <strong>Explore our services</strong>
                  <p>Find the right support for your business.</p>
                </div>

                <div className="nav-dropdown-grid">
                  {displayedServices.map((service) => (
                    <Link
                      href={service.href}
                      key={service.number}
                      className="nav-dropdown-item"
                      onClick={closeMenu}
                    >
                      <span className="nav-dropdown-icon">{service.icon}</span>
                      <span className="nav-dropdown-text">
                        <strong>{service.title}</strong>
                        <small>Explore service ↗</small>
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="nav-dropdown-footer">
                  <span>All your business needs, under one roof.</span>
                  <Link href="/contact" onClick={closeMenu}>Discuss a project ↗</Link>
                </div>
              </div>
            </div>

            <Link href="/client-reviews" onClick={closeMenu}>Client Reviews</Link>
            <Link href="/#leadership" onClick={closeMenu}>Leadership</Link>
            <Link href="/#team" onClick={closeMenu}>Our Team</Link>

            <Link
              href="/contact"
              className="nav-cta"
              onClick={closeMenu}
            >
              Contact ↗
            </Link>

            <Link
              href="/admin/login"
              className="nav-login"
              onClick={closeMenu}
            >
              <span>↗</span> Team Login
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              {heroCms?.eyebrow || "YOUR BUSINESS. OUR DIGITAL EXPERTISE."}
            </span>

            <h1>
              {heroCms?.heading || "Every service your business needs,"}
              <span>{heroCms?.highlight || " under one roof."}</span>
            </h1>

            <p>
              {heroCms?.description ||
                "From marketplace management and digital marketing to website development and business support, we help you build a stronger digital presence with practical solutions."}
            </p>

            <div className="hero-actions">
              <a
                href={whatsappLink("Hello Digital Consultancies, I found your website and would like to discuss my business requirements.")}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary whatsapp-hero-button"
              >
                <WhatsAppIcon size={19} />
                Discuss Your Project <span>↗</span>
              </a>

              <a href="#services" className="button button-secondary">
                Explore Services ↓
              </a>
            </div>

            <div className="hero-trust-line">
              <span>✦</span> Strategy · Creativity · Digital Growth
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-image" />
            <div className="hero-image-caption">
              <span>DIGITAL CONSULTANCIES</span>
              <strong>Designed for business growth.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <p>STRATEGY</p><span>✦</span><p>MARKETING</p><span>✦</span><p>TECHNOLOGY</p><span>✦</span><p>BUSINESS SUPPORT</p>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-section section-padding" id="about">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">ABOUT DIGITAL CONSULTANCIES</span>
            <h2 className="section-heading">
              {aboutCms?.heading ||
                "We bring your digital business needs together."}
            </h2>
          </div>

          <div className="about-copy">
            {validAboutParagraphs ? (
              aboutCms!.paragraphs!.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <>
                <p>
                  Digital Consultancies is built around a simple idea: businesses
                  should be able to access the digital services they need without
                  having to coordinate everything separately.
                </p>
                <p>
                  Whether you are starting a new business, building your online
                  presence or improving existing operations, we aim to provide
                  practical support through a range of digital and business services.
                </p>
                <p>
                  Our approach combines clear communication, thoughtful planning
                  and organised execution to help businesses move forward.
                </p>
              </>
            )}

            <Link href="/about" className="text-link">
              Discover Our Story ↗
            </Link>
          </div>
        </div>
      </section>

      {/* CEO SECTION */}
      <section className="ceo-note-section" id="leadership">
        <div className="container ceo-note-grid">
          <div className="ceo-photo-wrap">
            <Image
              src="/l.jpeg"
              alt="Hardik Bhalla, CEO of Digital Consultancies"
              width={600}
              height={700}
              className="ceo-photo"
              priority
            />

            <div className="ceo-photo-label">
              <span>LEADERSHIP</span>
              <strong>Hardik Bhalla</strong>
              <small>Chief Executive Officer</small>
            </div>
          </div>

          <div className="ceo-note-content">
            <span className="ceo-eyebrow">A NOTE FROM OUR CEO</span>
            <h2>Building businesses with purpose, clarity and confidence.</h2>
            <p>
              At Digital Consultancies, our vision is to help businesses
              build a stronger digital presence and create meaningful
              opportunities for growth. We believe every business deserves
              thoughtful strategies, the right guidance and dependable
              support to move forward.
            </p>
            <p>
              Our focus is on understanding each client&apos;s goals and
              delivering practical digital solutions that support their
              business journey.
            </p>

            <div className="ceo-signature">
              <strong>Hardik Bhalla</strong>
              <span>CEO, Digital Consultancies</span>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="team-section section-padding" id="team">
        <div className="container">
          <div className="section-heading-wrap">
            <span className="eyebrow">THE PEOPLE BEHIND THE WORK</span>
            <h2 className="section-heading">Meet the team.</h2>
            <p>
              A growing team bringing ideas, organisation and digital expertise together.
            </p>
          </div>

          <div className="team-grid">
            <article className="team-card">
              <div className="team-avatar">LG</div>
              <span className="team-role">TEAM LEAD</span>
              <h3>Lipika Goswami</h3>
              <p>
                Coordinating the team and contributing to the planning and development of digital solutions.
              </p>
            </article>

            <article className="team-card team-joining-card">
              <div className="team-avatar">✦</div>
              <span className="team-role">GROWING TOGETHER</span>
              <h3>More talent, more possibilities.</h3>
              <p>
                We are building a team focused on creativity, technology and delivering meaningful business support.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="services-heading">
            <div>
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2 className="section-heading">
                Find the support your business needs.
              </h2>
            </div>

            <p>
              Explore our services and discover practical solutions for
              different stages of your business journey. Tap any service to
              explore its dedicated page.
            </p>
          </div>

          <div className="services-grid">
            {displayedServices.map((service) => (
              <article className="service-card" key={service.number}>
                <div
                  className="service-card-image"
                  style={{ backgroundImage: `url("${service.image}")` }}
                >
                  <span className="service-card-number">{service.number}</span>
                  <span className="service-card-icon">{service.icon}</span>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p className="service-card-description">
                    {service.description}
                  </p>

                  <ul className="service-bullet-list">
                    {service.points.map((point) => (
                      <li key={point}>
                        <span>✦</span>{point}
                      </li>
                    ))}
                  </ul>

                  <Link href={service.href} className="service-explore-link">
                    Explore This Service <span>↗</span>
                  </Link>

                  <a
                    href={whatsappLink(`Hello Digital Consultancies, I am interested in your ${service.title} service. Please share more details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-whatsapp-link"
                  >
                    <WhatsAppIcon size={17} /> Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="services-bottom-note">
            <span>Have a requirement that is not listed here?</span>
            <a
              href={whatsappLink("Hello Digital Consultancies, I have a specific business requirement. I would like to discuss it.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tell us what you need ↗
            </a>
          </div>
        </div>
      </section>

      {/* MONTHLY GROWTH SECTION */}
      <section className="growth-section section-padding">
        <div className="container growth-grid">
          <div>
            <span className="eyebrow">BEYOND DAY-TO-DAY MANAGEMENT</span>

            <h2 className="section-heading">
              {growthCms?.heading ||
                "Monthly growth work that keeps your business moving."}
            </h2>

            <p>
              {growthCms?.description ||
                "E-commerce management is not just about handling daily operations. Consistent reviews and improvements can help businesses identify opportunities and make better-informed decisions."}
            </p>

            <a
              href={whatsappLink("Hello Digital Consultancies, I would like to know more about your monthly e-commerce growth work.")}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary whatsapp-hero-button"
            >
              <WhatsAppIcon size={19} /> Discuss Monthly Support <span>↗</span>
            </a>
          </div>

          <div className="growth-list">
            {displayedGrowthItems.map((item, index) => (
              <div className="growth-list-item" key={`${item}-${index}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
                <span>✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section section-padding" id="faq">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">GOT QUESTIONS?</span>
            <h2 className="section-heading">Frequently asked questions.</h2>
            <p>A few useful answers to help you understand how we work.</p>
          </div>

          <div className="faq-list">
            {displayedFaqs.map((faq, index) => (
              <article className="faq-item" key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                >
                  <span>{faq.question}</span>
                  <span>{openFaq === index ? "−" : "+"}</span>
                </button>

                {openFaq === index && (
                  <p className="faq-answer">{faq.answer}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S BUILD SOMETHING TOGETHER
          </span>

          <h2>
            Your next business move<br />starts with a conversation.
          </h2>

          <p>
            Tell us what you are working on and what kind of support you need.
            Let&apos;s discuss how Digital Consultancies can help your
            business move forward.
          </p>

          <Link href="/contact">
            Start a Conversation <span>↗</span>
          </Link>
        </div>

        <div className="tax-cta-mark">
          <span>DC</span>
          <small>DIGITAL CONSULTANCIES</small>
          <i>✳</i>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />
          <p>
            Practical business support, thoughtful digital solutions and services under one roof.
          </p>
          <Link href="/contact">Connect with us ↗</Link>
        </div>

        <div className="tax-footer-bottom">
          <span>© Digital Consultancies. All rights reserved.</span>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappLink("Hello Digital Consultancies, I visited your website and would like to know more about your services.")}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Digital Consultancies on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <WhatsAppIcon size={29} />
      </a>
    </main>
  );
}
