import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsapp =
  "https://wa.me/919625878336?text=" +
  encodeURIComponent(
    "Hello Digital Consultancies, I would like to enquire about Website Development services. Please share the details."
  );

const services = [
  {
    number: "01",
    icon: "▣",
    title: "Business Websites",
    subtitle: "Give your business a professional online presence",
    description:
      "Present your business, services, expertise and contact information through a well-structured website.",
    points: [
      "Professional homepage design",
      "About and service pages",
      "Contact and enquiry sections",
      "Business-focused layouts",
    ],
    tone: "lavender",
  },
  {
    number: "02",
    icon: "◇",
    title: "E-commerce Websites",
    subtitle: "Bring your products online",
    description:
      "Create an online storefront where customers can explore your products and understand your offerings.",
    points: [
      "Product and category pages",
      "Shopping cart functionality",
      "Product detail layouts",
      "Checkout integration planning",
    ],
    tone: "blue",
  },
  {
    number: "03",
    icon: "↗",
    title: "Landing Pages",
    subtitle: "Focused pages for specific campaigns",
    description:
      "Build dedicated pages for product launches, promotions, lead generation and marketing campaigns.",
    points: [
      "Campaign-specific page design",
      "Clear calls to action",
      "Enquiry forms",
      "Conversion-focused page structure",
    ],
    tone: "blush",
  },
  {
    number: "04",
    icon: "▤",
    title: "Website Redesign",
    subtitle: "Give your existing website a fresh direction",
    description:
      "Improve the look, structure and usability of an existing website to better reflect your current business.",
    points: [
      "Visual design improvements",
      "Content and layout restructuring",
      "Navigation improvements",
      "Mobile experience review",
    ],
    tone: "champagne",
  },
  {
    number: "05",
    icon: "⌘",
    title: "Responsive Web Design",
    subtitle: "A consistent experience across devices",
    description:
      "Design website layouts that adapt to different screen sizes, from desktop monitors to mobile phones.",
    points: [
      "Mobile-friendly layouts",
      "Tablet and desktop optimisation",
      "Readable typography",
      "Consistent navigation and spacing",
    ],
    tone: "blue",
  },
  {
    number: "06",
    icon: "⚙",
    title: "Website Maintenance",
    subtitle: "Keep your website organised and updated",
    description:
      "Get ongoing assistance for agreed website updates, content changes and routine maintenance activities.",
    points: [
      "Text and image updates",
      "Page and section changes",
      "Routine website checks",
      "Technical support as agreed",
    ],
    tone: "lavender",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, target audience, website goals and required features.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We organise the website structure, page layouts, visual direction and content requirements.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build the agreed website pages and functionality, then review the experience across devices.",
  },
  {
    number: "04",
    title: "Review & Launch",
    description:
      "We review the completed work with you, make agreed refinements and coordinate the launch.",
  },
];

const features = [
  {
    title: "Professional presentation",
    description:
      "A website that communicates your business clearly and confidently.",
  },
  {
    title: "Easy navigation",
    description:
      "A logical structure that helps visitors find important information.",
  },
  {
    title: "Responsive experience",
    description:
      "Layouts designed to work across mobile, tablet and desktop screens.",
  },
  {
    title: "Business-focused functionality",
    description:
      "Pages and features planned around the way your business operates.",
  },
];

const requirements = [
  "Your business and target audience",
  "Website type and required pages",
  "Design preferences and brand identity",
  "Features and integrations",
  "Content, images and domain requirements",
  "Timeline and project scope",
];

export default function WebsiteDevelopmentPage() {
  return (
    <main className="webdev-page">
      {/* SHARED HEADER */}
      <SiteHeader />

      {/* HERO */}
      <section className="webdev-hero">
        <div className="webdev-container webdev-hero-grid">
          <div className="webdev-hero-copy">
            <span className="webdev-kicker">
              WEBSITE DEVELOPMENT
            </span>

            <h1>
              Your business deserves a website that
              <span> works beautifully.</span>
            </h1>

            <p>
              From professional business websites to online stores and
              campaign landing pages, we create digital experiences that
              help your business present itself with clarity and confidence.
            </p>

            <div className="webdev-hero-actions">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="webdev-btn webdev-btn-primary"
              >
                Discuss Your Website <span>↗</span>
              </a>

              <a
                href="#webdev-services"
                className="webdev-btn webdev-btn-outline"
              >
                Explore Our Services
              </a>
            </div>

            <div className="webdev-hero-tags">
              <span>Business Websites</span>
              <span>E-commerce</span>
              <span>Landing Pages</span>
            </div>
          </div>

          <div className="webdev-hero-visual">
            <div className="webdev-hero-photo" />

            <div className="webdev-hero-caption">
              <span>DESIGN · DEVELOPMENT · EXPERIENCE</span>
              <strong>A digital home for your business.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="webdev-intro">
        <div className="webdev-container webdev-intro-grid">
          <div>
            <span className="webdev-kicker">
              YOUR ONLINE PRESENCE STARTS HERE
            </span>

            <h2>
              More than a website. A place where customers understand your
              business.
            </h2>
          </div>

          <div className="webdev-intro-copy">
            <p>
              Your website is often one of the first places people visit
              when they want to learn about your business. It should explain
              what you offer, make important information easy to find and
              give visitors a clear way to connect with you.
            </p>

            <p>
              We plan and develop websites around your business requirements,
              with attention to visual design, usability, responsive layouts
              and the functionality your project needs.
            </p>
          </div>
        </div>
      </section>

      {/* WEBSITE TYPES */}
      <section className="webdev-types">
        <div className="webdev-container">
          <div className="webdev-heading">
            <span className="webdev-kicker">
              WEBSITES FOR DIFFERENT NEEDS
            </span>

            <h2>What kind of website does your business need?</h2>

            <p>
              The right website depends on what you want visitors to see,
              understand and do.
            </p>
          </div>

          <div className="webdev-type-grid">
            <article className="webdev-type-card webdev-type-business">
              <div className="webdev-type-number">01 / BUSINESS</div>

              <div className="webdev-type-illustration webdev-business-art">
                <div className="webdev-browser">
                  <div className="webdev-browser-top">
                    <i />
                    <i />
                    <i />
                  </div>

                  <div className="webdev-browser-body">
                    <span />
                    <strong />
                    <strong />
                    <div />
                  </div>
                </div>
              </div>

              <h3>Business Website</h3>

              <p>
                Introduce your company, services, team and contact details
                through a professional online presence.
              </p>
            </article>

            <article className="webdev-type-card webdev-type-store">
              <div className="webdev-type-number">02 / E-COMMERCE</div>

              <div className="webdev-type-illustration webdev-store-art">
                <div className="webdev-store-window">
                  <div className="webdev-store-header" />

                  <div className="webdev-store-products">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="webdev-store-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>

              <h3>E-commerce Website</h3>

              <p>
                Present products through organised categories and product
                pages, with shopping features based on your requirements.
              </p>
            </article>

            <article className="webdev-type-card webdev-type-landing">
              <div className="webdev-type-number">03 / CAMPAIGN</div>

              <div className="webdev-type-illustration webdev-landing-art">
                <div className="webdev-landing-window">
                  <span />
                  <strong />
                  <strong />
                  <div />
                  <i />
                </div>
              </div>

              <h3>Landing Page</h3>

              <p>
                Focus visitor attention on a specific offer, service,
                campaign or enquiry action.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="webdev-services" id="webdev-services">
        <div className="webdev-container">
          <div className="webdev-heading webdev-centered">
            <span className="webdev-kicker">WHAT WE CAN BUILD</span>

            <h2>
              Website solutions designed around your business.
            </h2>

            <p>
              Explore the development services available for new websites
              and existing online platforms.
            </p>
          </div>

          <div className="webdev-service-grid">
            {services.map((service) => (
              <article
                className={`webdev-service-card webdev-tone-${service.tone}`}
                key={service.number}
              >
                <div className="webdev-card-top">
                  <span>{service.number}</span>
                  <div>{service.icon}</div>
                </div>

                <span className="webdev-service-subtitle">
                  {service.subtitle}
                </span>

                <h3>{service.title}</h3>

                <p className="webdev-service-description">
                  {service.description}
                </p>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="webdev-service-link"
                >
                  Enquire about this service <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="webdev-features">
        <div className="webdev-container webdev-features-grid">
          <div className="webdev-features-copy">
            <span className="webdev-kicker">
              BUILT WITH THE VISITOR IN MIND
            </span>

            <h2>
              A good website should look right and feel easy to use.
            </h2>

            <p>
              We pay attention to the details that shape the visitor
              experience, from the first impression to the moment someone
              gets in touch with your business.
            </p>

            <div className="webdev-feature-list">
              {features.map((feature, index) => (
                <div className="webdev-feature-item" key={feature.title}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <strong>{feature.title}</strong>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="webdev-features-visual">
            <div className="webdev-device-desktop">
              <div className="webdev-device-top">
                <i />
                <i />
                <i />
              </div>

              <div className="webdev-device-content">
                <span>YOUR BRAND</span>
                <strong>Make your first impression count.</strong>
                <p>
                  Showcase what makes your business different.
                </p>
                <div />
              </div>
            </div>

            <div className="webdev-device-mobile">
              <div className="webdev-mobile-speaker" />
              <span />
              <strong />
              <strong />
              <div />
              <i />
            </div>

            <div className="webdev-device-caption">
              <span>ONE WEBSITE</span>
              <strong>Multiple screen sizes.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="webdev-process">
        <div className="webdev-container">
          <div className="webdev-heading">
            <span className="webdev-kicker">
              OUR DEVELOPMENT PROCESS
            </span>

            <h2>
              From the first conversation to your website launch.
            </h2>

            <p>
              A clear process helps keep the project organised and makes
              sure the work stays aligned with your requirements.
            </p>
          </div>

          <div className="webdev-process-grid">
            {process.map((step) => (
              <article
                className="webdev-process-card"
                key={step.number}
              >
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT REQUIREMENTS */}
      <section className="webdev-requirements">
        <div className="webdev-container webdev-requirements-grid">
          <div className="webdev-requirements-copy">
            <span className="webdev-kicker">
              LET&apos;S PLAN YOUR PROJECT
            </span>

            <h2>
              Every website starts with understanding what you need.
            </h2>

            <p>
              Whether you are starting from scratch or improving an existing
              website, we begin by understanding your goals and the features
              your project requires.
            </p>
          </div>

          <div className="webdev-requirements-panel">
            <h3>What we discuss</h3>

            {requirements.map((item, index) => (
              <div className="webdev-requirement-row" key={item}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{item}</p>
                <b>✓</b>
              </div>
            ))}

            <p className="webdev-requirements-note">
              Final features, timelines and pricing are confirmed after
              understanding the project scope.
            </p>
          </div>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S BUILD YOUR ONLINE PRESENCE
          </span>

          <h2>
            Have an idea for a website?
            <br />
            Let&apos;s bring it to life.
          </h2>

          <p>
            Tell us about your business and the website you have in mind.
            We will understand your requirements and discuss how we can
            help bring your online presence to life.
          </p>

          <a
            href={whatsapp}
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
            href={whatsapp}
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