
import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsappBase = "https://wa.me/919625878336?text=";

function enquiryLink(topic: string) {
  const message = `Hello Digital Consultancies, I would like to know more about your ${topic} support. Please share the details.`;
  return whatsappBase + encodeURIComponent(message);
}

const whatsapp = enquiryLink("E-commerce Account Management across marketplaces");

const marketplaces = [
  {
    letter: "a",
    name: "Amazon",
    type: "MARKETPLACE SUPPORT",
    description:
      "Seller account assistance, catalogue management, product listings, pricing, inventory and account performance support.",
    theme: "amazon",
  },
  {
    letter: "F",
    name: "Flipkart",
    type: "MARKETPLACE SUPPORT",
    description:
      "Seller onboarding guidance, catalogue support, product updates, order monitoring and ongoing account management.",
    theme: "flipkart",
  },
  {
    letter: "M",
    name: "Meesho",
    type: "MARKETPLACE SUPPORT",
    description:
      "Supplier account assistance, catalogue creation, product uploads, pricing and order management support.",
    theme: "meesho",
  },
  {
    letter: "M",
    name: "Myntra",
    type: "MARKETPLACE SUPPORT",
    description:
      "Fashion catalogue coordination, product content, listing updates and marketplace operations support.",
    theme: "myntra",
  },
  {
    letter: "A",
    name: "AJIO",
    type: "MARKETPLACE SUPPORT",
    description:
      "Seller coordination, product catalogue support, listing updates and operational assistance.",
    theme: "ajio",
  },
  {
    letter: "J",
    name: "JioMart",
    type: "MARKETPLACE SUPPORT",
    description:
      "Seller support, catalogue coordination, product information updates and order operations assistance.",
    theme: "jiomart",
  },
  {
    letter: "S",
    name: "Shopify",
    type: "E-COMMERCE PLATFORM",
    description:
      "Online store setup assistance, product management, collections, inventory and store operations support.",
    theme: "shopify",
  },
  {
    letter: "+",
    name: "Other Platforms",
    type: "MORE PLATFORMS",
    description:
      "Support for other relevant marketplaces and e-commerce platforms based on your business requirements.",
    theme: "other",
  },
];

const services = [
  {
    number: "01",
    icon: "◈",
    title: "Seller Account Setup",
    description:
      "Start your marketplace journey with structured onboarding and seller account assistance.",
    points: [
      "Seller account guidance across supported platforms",
      "Business profile setup assistance",
      "Documentation and onboarding support",
      "Seller account configuration guidance",
    ],
    tone: "lavender",
  },
  {
    number: "02",
    icon: "▤",
    title: "Product Listings & Catalogue",
    description:
      "Make your products easier to understand and discover with organised, informative listings.",
    points: [
      "Product titles and descriptions",
      "Product attributes and specifications",
      "Category and catalogue management",
      "Listing content improvement",
    ],
    tone: "blue",
  },
  {
    number: "03",
    icon: "₹",
    title: "Pricing & Offers",
    description:
      "Keep product pricing organised and review suitable offers for your marketplace strategy.",
    points: [
      "Product price updates",
      "Offer and discount coordination",
      "Competitor price observations",
      "Pricing improvement suggestions",
    ],
    tone: "blush",
  },
  {
    number: "04",
    icon: "▦",
    title: "Inventory & Orders",
    description:
      "Stay on top of stock availability and everyday marketplace order activities.",
    points: [
      "Inventory updates and monitoring",
      "Stock availability coordination",
      "Order status monitoring",
      "Out-of-stock identification",
    ],
    tone: "champagne",
  },
  {
    number: "05",
    icon: "↻",
    title: "Returns & Account Health",
    description:
      "Keep track of important marketplace alerts, returns and account performance indicators.",
    points: [
      "Returns and cancellation monitoring",
      "Account health alert reviews",
      "Policy and performance warning tracking",
      "Issue identification and guidance",
    ],
    tone: "blue",
  },
  {
    number: "06",
    icon: "↗",
    title: "Monthly Growth Management",
    description:
      "Use regular performance reviews to understand your results and plan your next steps.",
    points: [
      "Monthly sales and orders report",
      "Top and slow-moving product analysis",
      "Listing keyword updates",
      "Next-month action plan",
    ],
    tone: "lavender",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your products, current marketplace presence and business objectives.",
  },
  {
    number: "02",
    title: "Review & Plan",
    description:
      "We review your requirements and identify the account activities that need attention.",
  },
  {
    number: "03",
    title: "Manage",
    description:
      "We work on the agreed activities and help keep your marketplace operations organised.",
  },
  {
    number: "04",
    title: "Analyse & Improve",
    description:
      "We review performance, share useful observations and plan the next steps together.",
  },
];

const monthlyWork = [
  "Monthly sales and orders report",
  "Top-performing product analysis",
  "Slow-moving product identification",
  "Price and offer review",
  "Listing keyword updates",
  "Account health warning review",
  "Next-month action plan",
];

export default function EcommerceManagementPage() {
  return (
    <main className="ecom-page">
      <SiteHeader />

      {/* HERO */}
      <section className="ecom-hero">
        <div className="ecom-container ecom-hero-grid">
          <div className="ecom-hero-copy">
            <span className="ecom-kicker">
              E-COMMERCE ACCOUNT MANAGEMENT
            </span>

            <h1>
              Turn your marketplace presence into a{" "}
              <span>managed business.</span>
            </h1>

            <p>
              From seller account setup and product listings to inventory,
              pricing and monthly growth reviews — get organised support
              across leading marketplaces and e-commerce platforms.
            </p>

            <div className="ecom-hero-buttons">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="ecom-btn ecom-btn-primary"
              >
                Discuss Your Requirements <span>↗</span>
              </a>

              <a
                href="#ecom-offerings"
                className="ecom-btn ecom-btn-outline"
              >
                Explore Our Services
              </a>
            </div>

            <div className="ecom-hero-meta">
              <span>Multi-platform support</span>
              <strong>Amazon</strong>
              <i />
              <strong>Flipkart</strong>
              <i />
              <strong>Meesho & more</strong>
            </div>
          </div>

          <div className="ecom-hero-image">
            <div className="ecom-hero-image-label">
              <span>YOUR MARKETPLACE, BETTER MANAGED</span>
              <strong>
                Plan with purpose. Manage with clarity.
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="ecom-intro">
        <div className="ecom-container ecom-intro-grid">
          <div>
            <span className="ecom-kicker">
              MORE THAN JUST SELLING ONLINE
            </span>

            <h2>
              A successful marketplace needs attention at every step.
            </h2>
          </div>

          <div className="ecom-intro-copy">
            <p>
              Running an online business involves much more than uploading
              products. Listings, pricing, inventory, orders, returns and
              account performance all need consistent attention.
            </p>

            <p>
              Digital Consultancies helps bring these activities together
              through practical account management and ongoing support
              across multiple e-commerce platforms.
            </p>
          </div>
        </div>
      </section>

      {/* MARKETPLACES */}
      <section className="ecom-platform-section">
        <div className="ecom-container">
          <div className="ecom-heading">
            <span className="ecom-kicker">WHERE WE SUPPORT YOU</span>

            <h2>
              Manage your business across leading marketplaces.
            </h2>

            <p>
              Support for sellers looking to establish, organise and
              strengthen their online marketplace operations.
            </p>
          </div>

          <div className="ecom-platform-grid">
            {marketplaces.map((platform) => (
              <article
                className={`ecom-platform-card ecom-platform-${platform.theme}`}
                key={platform.name}
              >
                <div
                  className={`ecom-platform-logo ecom-platform-logo-${platform.theme}`}
                >
                  {platform.letter}
                </div>

                <div className="ecom-platform-content">
                  <span>{platform.type}</span>
                  <h3>{platform.name}</h3>
                  <p>{platform.description}</p>
                </div>

                <span className="ecom-platform-arrow">↗</span>
              </article>
            ))}
          </div>

          <p className="ecom-platform-note">
            Platform services are subject to seller eligibility, account
            access, platform policies and the agreed scope of work.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="ecom-offerings" id="ecom-offerings">
        <div className="ecom-container">
          <div className="ecom-heading ecom-heading-center">
            <span className="ecom-kicker">WHAT WE TAKE CARE OF</span>

            <h2>
              Complete support for your e-commerce operations.
            </h2>

            <p>
              Explore the different areas we can help you manage throughout
              your marketplace journey.
            </p>
          </div>

          <div className="ecom-offering-grid">
            {services.map((service) => (
              <article
                className={`ecom-offering-card tone-${service.tone}`}
                key={service.number}
              >
                <div className="ecom-offering-top">
                  <span className="ecom-offering-number">
                    {service.number}
                  </span>

                  <span className="ecom-offering-icon">
                    {service.icon}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="ecom-offering-description">
                  {service.description}
                </p>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MONTHLY GROWTH */}
      <section className="ecom-monthly">
        <div className="ecom-container ecom-monthly-grid">
          <div className="ecom-monthly-copy">
            <span className="ecom-kicker">
              ONGOING BUSINESS IMPROVEMENT
            </span>

            <h2>
              Monthly Growth Work.
              <span> Make every month count.</span>
            </h2>

            <p>
              Managing an account is only one part of the journey. Regular
              reviews help you understand what is performing, what needs
              attention and where to focus next.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="ecom-btn ecom-btn-primary"
            >
              Enquire About Monthly Management <span>↗</span>
            </a>
          </div>

          <div className="ecom-monthly-panel">
            <div className="ecom-monthly-panel-head">
              <div>
                <span>YOUR MONTHLY REVIEW</span>
                <h3>Growth activity overview</h3>
              </div>

              <div className="ecom-monthly-mark">↗</div>
            </div>

            {monthlyWork.map((item, index) => (
              <div className="ecom-monthly-row" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
                <b>✓</b>
              </div>
            ))}

            <p className="ecom-monthly-note">
              Reporting and activities are aligned with the agreed scope
              of work and the information available in your seller account.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="ecom-process">
        <div className="ecom-container">
          <div className="ecom-heading">
            <span className="ecom-kicker">OUR WORKING APPROACH</span>

            <h2>A clear process. A focused partnership.</h2>

            <p>
              We keep the process simple, transparent and aligned with
              your business requirements.
            </p>
          </div>

          <div className="ecom-process-grid">
            {steps.map((step) => (
              <article className="ecom-process-card" key={step.number}>
                <span className="ecom-process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="ecom-why">
        <div className="ecom-container ecom-why-grid">
          <div className="ecom-why-copy">
            <span className="ecom-kicker">
              WHY DIGITAL CONSULTANCIES
            </span>

            <h2>
              One business partner. A more organised marketplace journey.
            </h2>

            <p>
              We focus on understanding your business, paying attention
              to the details and helping you manage your marketplace
              activities with a clear direction.
            </p>
          </div>

          <div className="ecom-why-list">
            <div>
              <span>01</span>
              <p>
                <strong>Structured account management</strong>
                <small>
                  Keep essential marketplace activities organised.
                </small>
              </p>
            </div>

            <div>
              <span>02</span>
              <p>
                <strong>Practical business support</strong>
                <small>
                  Work based on your products and business requirements.
                </small>
              </p>
            </div>

            <div>
              <span>03</span>
              <p>
                <strong>Performance-focused reviews</strong>
                <small>
                  Understand results through useful reports and observations.
                </small>
              </p>
            </div>

            <div>
              <span>04</span>
              <p>
                <strong>Consistent communication</strong>
                <small>
                  Stay informed about priorities and agreed activities.
                </small>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S GET YOUR MARKETPLACE ORGANISED
          </span>

          <h2>
            Ready to bring more structure to your marketplace business?
          </h2>

          <p>
            Tell us what you sell, where you sell and what support you need.
            Let&apos;s explore how we can work together.
          </p>

          <a
            href={enquiryLink("E-commerce Account Management across marketplaces")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start a Conversation <span>↗</span>
          </a>
        </div>

        <div className="tax-cta-mark">
          <span>DC</span>
          <small>DIGITAL CONSULTANCIES</small>
          <i>✳</i>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE FOOTER */}
      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={enquiryLink("E-commerce Account Management")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect with us ↗
          </a>
        </div>

        <div className="tax-footer-bottom">
          <span>
            © Digital Consultancies. All rights reserved.
          </span>

          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
