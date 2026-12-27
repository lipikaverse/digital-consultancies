import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsapp =
  "https://wa.me/919625878336?text=" +
  encodeURIComponent(
    "Hello Digital Consultancies, I would like to enquire about Digital Marketing and Advertising services. Please share the details."
  );

const services = [
  {
    number: "01",
    icon: "◎",
    title: "Meta Ads",
    subtitle: "Facebook & Instagram Advertising",
    description:
      "Reach relevant audiences and promote your products or services through carefully planned social media advertising campaigns.",
    points: [
      "Campaign planning and setup",
      "Audience and location targeting",
      "Ad creative and copy coordination",
      "Campaign monitoring",
    ],
    tone: "lavender",
  },
  {
    number: "02",
    icon: "▣",
    title: "Social Media Management",
    subtitle: "Build a consistent online presence",
    description:
      "Create a more organised social media presence with content planning, creative direction and regular account activity.",
    points: [
      "Content calendar planning",
      "Post and caption coordination",
      "Creative and graphic content",
      "Page activity and consistency",
    ],
    tone: "blue",
  },
  {
    number: "03",
    icon: "⌕",
    title: "Google Ads",
    subtitle: "Search & Display Campaigns",
    description:
      "Promote your business through Google advertising campaigns designed around relevant search intent and business goals.",
    points: [
      "Search campaign planning",
      "Keyword research and selection",
      "Ad copy coordination",
      "Performance monitoring",
    ],
    tone: "champagne",
  },
  {
    number: "04",
    icon: "▤",
    title: "Marketplace Advertising",
    subtitle: "Promote products where customers shop",
    description:
      "Support product visibility through advertising opportunities on online marketplaces, based on your catalogue and goals.",
    points: [
      "Marketplace campaign planning",
      "Product promotion strategy",
      "Keyword and targeting review",
      "Campaign performance tracking",
    ],
    tone: "blush",
  },
  {
    number: "05",
    icon: "✉",
    title: "Email Marketing",
    subtitle: "Stay connected with your audience",
    description:
      "Plan useful email communication that helps your business share updates, offers and relevant information with customers.",
    points: [
      "Email campaign planning",
      "Promotional email content",
      "Customer communication ideas",
      "Campaign performance review",
    ],
    tone: "blue",
  },
  {
    number: "06",
    icon: "↗",
    title: "Campaign Reporting & Optimisation",
    subtitle: "Understand what is working",
    description:
      "Review campaign performance, identify improvement opportunities and make informed decisions about future marketing activity.",
    points: [
      "Campaign performance summaries",
      "Audience and engagement observations",
      "Creative and keyword review",
      "Recommendations for next steps",
    ],
    tone: "lavender",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "We learn about your products, services, audience, goals and current marketing activities.",
  },
  {
    number: "02",
    title: "Build the Strategy",
    description:
      "We identify suitable platforms, campaign objectives, audiences and content requirements.",
  },
  {
    number: "03",
    title: "Launch & Manage",
    description:
      "We coordinate the agreed marketing activities and monitor campaign performance.",
  },
  {
    number: "04",
    title: "Review & Improve",
    description:
      "We study the available results and discuss practical improvements for upcoming campaigns.",
  },
];

const marketingBenefits = [
  {
    title: "Clear campaign objectives",
    description: "Know what each campaign is intended to achieve.",
  },
  {
    title: "Audience-focused planning",
    description: "Build campaigns around the people you want to reach.",
  },
  {
    title: "Consistent brand communication",
    description: "Keep your messaging and visual identity aligned.",
  },
  {
    title: "Performance-based decisions",
    description: "Use campaign data to guide future improvements.",
  },
];

export default function DigitalMarketingPage() {
  return (
    <main className="dm-page">
      {/* SHARED NAVIGATION */}
      <SiteHeader />

      {/* HERO */}
      <section className="dm-hero">
        <div className="dm-container dm-hero-grid">
          <div className="dm-hero-copy">
            <span className="dm-kicker">
              DIGITAL MARKETING & ADVERTISING
            </span>

            <h1>
              Make your brand
              <span> impossible to ignore.</span>
            </h1>

            <p>
              Grow your online presence with thoughtful digital marketing,
              targeted advertising and consistent brand communication.
              We help businesses plan and manage marketing activities across
              the platforms that matter.
            </p>

            <div className="dm-hero-actions">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-btn dm-btn-primary"
              >
                Discuss Your Marketing Goals <span>↗</span>
              </a>

              <a href="#dm-services" className="dm-btn dm-btn-outline">
                Explore Our Services
              </a>
            </div>

            <div className="dm-platform-tags">
              <span>Meta</span>
              <span>Google</span>
              <span>Marketplaces</span>
              <span>Email</span>
            </div>
          </div>

          <div className="dm-hero-visual">
            <div className="dm-hero-photo" />

            <div className="dm-hero-caption">
              <span>STRATEGY · CREATIVITY · PERFORMANCE</span>
              <strong>
                Good marketing starts with a clear direction.
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="dm-intro">
        <div className="dm-container dm-intro-grid">
          <div>
            <span className="dm-kicker">
              YOUR DIGITAL GROWTH PARTNER
            </span>

            <h2>
              Marketing is not just about being seen. It is about being
              remembered.
            </h2>
          </div>

          <div className="dm-intro-copy">
            <p>
              A strong digital presence brings together the right message,
              the right audience and the right platform. Every business has
              different goals, which is why marketing should not follow a
              one-size-fits-all approach.
            </p>

            <p>
              Digital Consultancies helps businesses organise their digital
              marketing activities, build visibility and review campaign
              performance with a clear business focus.
            </p>
          </div>
        </div>
      </section>

      {/* PLATFORM STRIP */}
      <section className="dm-platform-section">
        <div className="dm-container">
          <div className="dm-platform-heading">
            <span className="dm-kicker">MARKETING CHANNELS</span>

            <h2>
              Reach your audience across the digital landscape.
            </h2>

            <p>
              Choose the channels that make sense for your business,
              audience and marketing objectives.
            </p>
          </div>

          <div className="dm-platform-grid">
            <article className="dm-platform-card dm-meta-card">
              <div className="dm-platform-symbol">M</div>
              <span>SOCIAL ADVERTISING</span>
              <h3>Meta</h3>
              <p>Facebook and Instagram campaign support.</p>
            </article>

            <article className="dm-platform-card dm-google-card">
              <div className="dm-platform-symbol">G</div>
              <span>SEARCH ADVERTISING</span>
              <h3>Google</h3>
              <p>Search and display campaign support.</p>
            </article>

            <article className="dm-platform-card dm-market-card">
              <div className="dm-platform-symbol">▣</div>
              <span>PRODUCT ADVERTISING</span>
              <h3>Marketplaces</h3>
              <p>Advertising support for online product sellers.</p>
            </article>

            <article className="dm-platform-card dm-email-card">
              <div className="dm-platform-symbol">✉</div>
              <span>CUSTOMER COMMUNICATION</span>
              <h3>Email</h3>
              <p>Promotional and informative email campaigns.</p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="dm-services" id="dm-services">
        <div className="dm-container">
          <div className="dm-section-heading dm-centered">
            <span className="dm-kicker">WHAT WE OFFER</span>

            <h2>
              Digital marketing services for every stage of growth.
            </h2>

            <p>
              From building awareness to managing campaigns, explore the
              support your business can receive.
            </p>
          </div>

          <div className="dm-service-grid">
            {services.map((service) => (
              <article
                className={`dm-service-card dm-tone-${service.tone}`}
                key={service.number}
              >
                <div className="dm-card-top">
                  <span>{service.number}</span>
                  <div>{service.icon}</div>
                </div>

                <span className="dm-service-subtitle">
                  {service.subtitle}
                </span>

                <h3>{service.title}</h3>

                <p className="dm-service-description">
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

      {/* CAMPAIGN APPROACH */}
      <section className="dm-approach">
        <div className="dm-container dm-approach-grid">
          <div className="dm-approach-image">
            <div className="dm-approach-image-overlay">
              <span>THE RIGHT PLAN MAKES A DIFFERENCE</span>
              <strong>
                Think strategically. Communicate creatively.
              </strong>
            </div>
          </div>

          <div className="dm-approach-copy">
            <span className="dm-kicker">OUR MARKETING APPROACH</span>

            <h2>Every campaign should have a purpose.</h2>

            <p>
              We believe marketing decisions should connect with real
              business objectives. Before planning an activity, we look at
              what your business wants to achieve and how the available
              channels can support it.
            </p>

            <div className="dm-benefit-list">
              {marketingBenefits.map((benefit, index) => (
                <div className="dm-benefit-item" key={benefit.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <div>
                    <strong>{benefit.title}</strong>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="dm-process">
        <div className="dm-container">
          <div className="dm-section-heading">
            <span className="dm-kicker">HOW WE WORK</span>

            <h2>
              From your first idea to a managed campaign.
            </h2>

            <p>
              A straightforward working process keeps your marketing
              activities aligned with your business priorities.
            </p>
          </div>

          <div className="dm-process-grid">
            {process.map((step) => (
              <article className="dm-process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REPORTING */}
      <section className="dm-reporting">
        <div className="dm-container dm-reporting-grid">
          <div className="dm-reporting-copy">
            <span className="dm-kicker">
              MEASURE. LEARN. IMPROVE.
            </span>

            <h2>Do not just run campaigns. Understand them.</h2>

            <p>
              Marketing performance should be reviewed regularly. We help
              you understand the available campaign information, identify
              areas that need attention and discuss the next steps.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="dm-btn dm-btn-primary"
            >
              Enquire About Marketing Support <span>↗</span>
            </a>
          </div>

          <div className="dm-report-card">
            <div className="dm-report-card-head">
              <div>
                <span>CAMPAIGN REVIEW</span>
                <h3>What we look at</h3>
              </div>

              <div className="dm-report-icon">↗</div>
            </div>

            {[
              "Campaign reach and impressions",
              "Clicks and audience engagement",
              "Ad creative observations",
              "Keyword and targeting review",
              "Available conversion data",
              "Recommendations for improvement",
            ].map((item, index) => (
              <div className="dm-report-row" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
                <b>✓</b>
              </div>
            ))}

            <p className="dm-report-note">
              Reporting depends on the advertising platform, account
              access and data available for the campaign.
            </p>
          </div>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S GROW YOUR DIGITAL PRESENCE
          </span>

          <h2>
            Have a business to grow?
            <br />
            Let&apos;s talk marketing.
          </h2>

          <p>
            Share your business goals and current marketing requirements.
            We will discuss your needs and explore a suitable way forward.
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