
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import BrandLogo from "../../components/BrandLogo";

const whatsappBase = "https://wa.me/919625878336?text=";

function enquiryLink(topic: string) {
  const message = `Hello Digital Consultancies, I would like to know more about your ${topic} support. Please share the details.`;
  return whatsappBase + encodeURIComponent(message);
}

const platforms = [
  {
    name: "Blinkit",
    category: "Quick Commerce",
    icon: "⚡",
    description:
      "Support for brands looking to establish and improve their product presence on Blinkit.",
    services: [
      "Seller onboarding guidance",
      "Product catalogue and listing support",
      "Pricing and offer coordination",
      "Inventory and availability monitoring",
    ],
  },
  {
    name: "Swiggy Instamart",
    category: "Quick Commerce",
    icon: "🛒",
    description:
      "Organised platform support to help brands manage their Instamart presence and product catalogue.",
    services: [
      "Onboarding and account coordination",
      "Product listing management",
      "Pricing and promotional updates",
      "Catalogue and inventory coordination",
    ],
  },
  {
    name: "Swiggy",
    category: "Food Delivery",
    icon: "🍽️",
    description:
      "Support for restaurants and food businesses looking to manage their Swiggy presence more effectively.",
    services: [
      "Restaurant listing support",
      "Menu and item updates",
      "Pricing and offer coordination",
      "Promotional campaign assistance",
    ],
  },
  {
    name: "Zomato",
    category: "Food Delivery",
    icon: "🥡",
    description:
      "Practical support for restaurants and food brands managing their Zomato listings and customer-facing information.",
    services: [
      "Restaurant onboarding guidance",
      "Menu and catalogue updates",
      "Pricing and availability coordination",
      "Promotional support",
    ],
  },
];

const supportItems = [
  {
    number: "01",
    title: "Account & Onboarding Support",
    description:
      "Guidance and coordination for businesses looking to establish their presence on relevant platforms.",
  },
  {
    number: "02",
    title: "Catalogue & Menu Management",
    description:
      "Organised product listings, menu information, descriptions, images and catalogue updates.",
  },
  {
    number: "03",
    title: "Pricing & Promotions",
    description:
      "Support with pricing updates, offers and promotional coordination based on business requirements.",
  },
  {
    number: "04",
    title: "Inventory & Availability",
    description:
      "Coordination of stock information, product availability and catalogue accuracy.",
  },
  {
    number: "05",
    title: "Performance Review",
    description:
      "Periodic review of available business performance information and opportunities for improvement.",
  },
  {
    number: "06",
    title: "Ongoing Account Support",
    description:
      "Organised assistance with routine platform updates, coordination and account-related requirements.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your business, products, current platform presence and goals.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify the relevant platforms and support activities for your requirements.",
  },
  {
    number: "03",
    title: "Manage",
    description:
      "We work on agreed catalogue, pricing, promotional and account support activities.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "We review progress and discuss improvements and next steps.",
  },
];

export default function QuickCommercePage() {
  return (
    <main className="tax-page quick-commerce-page">
      <SiteHeader />

      {/* HERO SECTION */}

      <section className="tax-hero">
        <div className="tax-hero-content">
          <span className="tax-section-label">
            QUICK COMMERCE MANAGEMENT
          </span>

          <h1>
            Your brand,
            <br />
            closer to customers.
          </h1>

          <p>
            Manage your quick commerce and food delivery platform presence
            with organised support for listings, menus, pricing, inventory
            and promotional activities.
          </p>

          <div className="tax-hero-actions">
            <a
              href={enquiryLink("quick commerce management")}
              target="_blank"
              rel="noopener noreferrer"
              className="tax-primary-button"
            >
              Enquire About Quick Commerce <span>↗</span>
            </a>

            <Link href="/" className="tax-secondary-button">
              Back to Home
            </Link>
          </div>

          <div className="quick-commerce-platform-tags">
            <span>Blinkit</span>
            <span>Swiggy Instamart</span>
            <span>Swiggy</span>
            <span>Zomato</span>
          </div>
        </div>

        <div className="tax-hero-visual quick-commerce-hero-visual">
          <div className="quick-commerce-visual-card">
            <span>PLATFORM SUPPORT</span>
            <strong>One organised approach.</strong>
            <p>Listings · Pricing · Inventory · Promotions</p>
            <div className="quick-commerce-visual-icons">
              <span>⚡</span>
              <span>🛒</span>
              <span>🍽️</span>
              <span>🥡</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="tax-intro-section">
        <div className="tax-intro-inner">
          <span className="tax-section-label">
            CONNECT WITH MORE CUSTOMERS
          </span>

          <h2>
            Make your products and services easier to discover.
          </h2>

          <p>
            Quick commerce and food delivery platforms give businesses
            additional ways to reach customers. We help organise the
            operational side of your platform presence so you can focus
            on running your business.
          </p>
        </div>
      </section>

      {/* PLATFORMS */}

      <section className="quick-commerce-platform-section section-padding">
        <div className="container">
          <div className="section-heading-wrap">
            <span className="eyebrow">PLATFORMS WE SUPPORT</span>

            <h2 className="section-heading">
              One service. Multiple platforms.
            </h2>

            <p>
              Explore the platform support available for product brands,
              retailers, restaurants and food businesses.
            </p>
          </div>

          <div className="quick-commerce-platform-grid">
            {platforms.map((platform, index) => (
              <article
                className="quick-commerce-platform-card"
                key={platform.name}
              >
                <div className="quick-commerce-platform-card-top">
                  <span className="quick-commerce-platform-icon">
                    {platform.icon}
                  </span>

                  <span className="quick-commerce-platform-number">
                    0{index + 1}
                  </span>
                </div>

                <span className="quick-commerce-category">
                  {platform.category}
                </span>

                <h3>{platform.name}</h3>

                <p>{platform.description}</p>

                <ul>
                  {platform.services.map((service) => (
                    <li key={service}>
                      <span>✦</span>
                      {service}
                    </li>
                  ))}
                </ul>

                <a
                  href={enquiryLink(`${platform.name} platform support`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-commerce-card-link"
                >
                  Enquire About {platform.name} <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE MANAGE */}

      <section className="quick-commerce-support-section section-padding">
        <div className="container">
          <div className="services-heading">
            <div>
              <span className="eyebrow">OUR SUPPORT</span>

              <h2 className="section-heading">
                The details that keep your platform organised.
              </h2>
            </div>

            <p>
              From initial coordination to ongoing management, we provide
              structured support around your platform requirements.
            </p>
          </div>

          <div className="quick-commerce-support-grid">
            {supportItems.map((item) => (
              <article
                className="quick-commerce-support-card"
                key={item.number}
              >
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN BENEFIT */}

      <section className="quick-commerce-audience-section section-padding">
        <div className="container quick-commerce-audience-grid">
          <div>
            <span className="eyebrow">WHO CAN WORK WITH US?</span>

            <h2 className="section-heading">
              Support for growing product and food businesses.
            </h2>

            <p>
              Whether you are introducing a new brand or improving your
              existing platform operations, we can discuss a suitable
              support plan.
            </p>

            <a
              href={enquiryLink("quick commerce business support")}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Discuss Your Requirements <span>↗</span>
            </a>
          </div>

          <div className="quick-commerce-audience-list">
            {[
              "Consumer product brands",
              "Packaged food businesses",
              "Grocery and retail businesses",
              "Restaurants and cloud kitchens",
              "New and growing businesses",
            ].map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
                <span>✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section className="process-section section-padding">
        <div className="container">
          <div className="section-heading-wrap">
            <span className="eyebrow">HOW WE WORK</span>

            <h2 className="section-heading">
              Simple steps. Organised support.
            </h2>

            <p>
              A straightforward process designed around your business
              requirements.
            </p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - SAME ORIGINAL TAX DESIGN */}

      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S GROW YOUR PLATFORM PRESENCE
          </span>

          <h2>
            Ready to take your
            <br />
            brand to more customers?
          </h2>

          <p>
            Tell us about your business and the platforms you are interested
            in. We will discuss your requirements and explain how we can
            support your quick commerce journey.
          </p>

          <a
            href={enquiryLink("quick commerce management")}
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

      {/* FOOTER - SAME ORIGINAL TAX DESIGN */}

      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={enquiryLink("quick commerce and business support")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect with us ↗
          </a>
        </div>

        <div className="tax-footer-bottom">
          <span>© Digital Consultancies. All rights reserved.</span>

          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
