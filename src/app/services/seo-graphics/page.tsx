import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsapp =
  "https://wa.me/919625878336?text=" +
  encodeURIComponent(
    "Hello Digital Consultancies, I would like to enquire about SEO and Graphics services."
  );

const services = [
  {
    number: "01",
    icon: "⌕",
    title: "SEO Strategy & Website Audit",
    description:
      "Understand where your website stands and identify opportunities to improve its visibility in search engines.",
    points: [
      "Website SEO audit",
      "SEO performance review",
      "Competitor analysis",
      "Improvement recommendations",
    ],
    color: "lavender",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Keyword Research",
    description:
      "Discover relevant search terms your potential customers use and build a keyword strategy around your business.",
    points: [
      "Keyword discovery",
      "Search intent analysis",
      "Keyword mapping",
      "Competitor keyword research",
    ],
    color: "blue",
  },
  {
    number: "03",
    icon: "↗",
    title: "On-Page SEO",
    description:
      "Improve your website pages so search engines and visitors can better understand your content.",
    points: [
      "Page titles and meta descriptions",
      "Heading structure",
      "Content optimisation",
      "Internal linking suggestions",
    ],
    color: "blush",
  },
  {
    number: "04",
    icon: "⚙",
    title: "Technical SEO",
    description:
      "Work on the technical foundations that help search engines discover, crawl and understand your website.",
    points: [
      "Website crawlability review",
      "Mobile-friendliness checks",
      "Page speed recommendations",
      "Indexing and sitemap review",
    ],
    color: "champagne",
  },
  {
    number: "05",
    icon: "◎",
    title: "Local & Content SEO",
    description:
      "Build a stronger online presence through locally relevant optimisation and useful, search-focused content.",
    points: [
      "Local SEO guidance",
      "Google Business Profile support",
      "Content planning",
      "Blog and page optimisation",
    ],
    color: "blue",
  },
  {
    number: "06",
    icon: "✳",
    title: "Graphic Design & Brand Creatives",
    description:
      "Create professional visual communication that gives your business a consistent and recognisable identity.",
    points: [
      "Social media creatives",
      "Promotional banners",
      "Website graphics",
      "Marketing and advertising creatives",
    ],
    color: "lavender",
  },
  {
    number: "07",
    icon: "▧",
    title: "Social Media Graphics",
    description:
      "Make your social media presence visually engaging with designs that communicate your brand message.",
    points: [
      "Instagram post designs",
      "Story and promotional designs",
      "Campaign creatives",
      "Product and service graphics",
    ],
    color: "blush",
  },
  {
    number: "08",
    icon: "▤",
    title: "Marketing Collateral",
    description:
      "Present your business professionally across both digital and print communication materials.",
    points: [
      "Digital brochures",
      "Business presentations",
      "Flyers and promotional materials",
      "Business profile designs",
    ],
    color: "champagne",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, audience, goals and current online presence.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify priorities and prepare an SEO or creative direction suited to your needs.",
  },
  {
    number: "03",
    title: "Create & Optimise",
    description:
      "We work on the agreed optimisation activities and develop your visual assets.",
  },
  {
    number: "04",
    title: "Review & Improve",
    description:
      "We review the work, share updates and identify opportunities for further improvement.",
  },
];

const benefits = [
  {
    icon: "⌕",
    title: "Better Search Visibility",
    description:
      "Build a stronger foundation for your website to be discovered through relevant searches.",
  },
  {
    icon: "✳",
    title: "Consistent Brand Identity",
    description:
      "Maintain a professional and recognisable visual identity across your platforms.",
  },
  {
    icon: "◈",
    title: "Audience-Focused Work",
    description:
      "Create content and designs with your target audience and business objectives in mind.",
  },
  {
    icon: "↗",
    title: "Continuous Improvement",
    description:
      "Review performance and refine your digital presence as your business grows.",
  },
];

export default function SeoGraphicsPage() {
  return (
    <main className="seo-page">
      <SiteHeader />

      {/* HERO SECTION */}
      <section className="seo-hero">
        <div className="seo-hero-content">
          <div className="seo-eyebrow">
            <span />
            SEARCH VISIBILITY & CREATIVE DESIGN
          </div>

          <h1>
            Get discovered.
            <br />
            <span>Look unforgettable.</span>
          </h1>

          <p>
            Your business deserves more than just an online presence. We
            combine thoughtful SEO strategies with professional graphic
            design to help your brand get noticed and remembered.
          </p>

          <div className="seo-hero-actions">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              Discuss Your Project <span>↗</span>
            </a>
            <a href="#seo-services" className="seo-secondary-link">
              Explore Services ↓
            </a>
          </div>

          <div className="seo-hero-trust">
            <span>SEO & Strategy</span>
            <span>Creative Graphics</span>
            <span>Brand Consistency</span>
          </div>
        </div>

        <div className="seo-hero-visual">
          <div className="seo-visual-image" />

          <div className="seo-visual-label">
            <span className="seo-label-icon">✳</span>
            <div>
              <strong>Digital presence</strong>
              <small>Built with purpose</small>
            </div>
          </div>

          <div className="seo-visual-sticker">
            <span>SEO</span>
            <span>+</span>
            <span>DESIGN</span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="seo-intro">
        <div>
          <span className="seo-section-label">YOUR BRAND, STRONGER</span>
          <h2>
            Visibility brings attention.
            <br />
            Design builds recognition.
          </h2>
        </div>

        <p>
          Search optimisation helps the right people find your business.
          Creative design helps them understand what makes your brand
          different. Bring both together with one coordinated approach.
        </p>
      </section>

      {/* SERVICES SECTION */}
      <section className="seo-services-section" id="seo-services">
        <div className="seo-section-heading">
          <span className="seo-section-label">WHAT WE CAN DO FOR YOU</span>
          <h2>
            Everything your brand needs
            <br />
            to stand out online.
          </h2>
          <p>
            Explore our SEO and creative services, designed around your
            business goals and digital presence.
          </p>
        </div>

        <div className="seo-services-grid">
          {services.map((service) => (
            <article
              className={`seo-service-card seo-card-${service.color}`}
              key={service.number}
            >
              <div className="seo-card-top">
                <span className="seo-card-icon">{service.icon}</span>
                <span className="seo-card-number">{service.number}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <ul>
                {service.points.map((point) => (
                  <li key={point}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire about this service <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SHOWCASE SECTION */}
      <section className="seo-showcase">
        <div className="seo-showcase-content">
          <span className="seo-section-label">TWO DISCIPLINES. ONE BRAND.</span>
          <h2>
            Strategy meets
            <br />
            <span>creativity.</span>
          </h2>
          <p>
            A strong digital brand needs both discoverability and a
            memorable visual identity. Our approach brings these elements
            together so your online presence feels consistent and
            purposeful.
          </p>

          <div className="seo-showcase-points">
            <div>
              <span>01</span>
              <p>
                <strong>Be easier to discover</strong>
                <small>Build a search-friendly digital foundation.</small>
              </p>
            </div>

            <div>
              <span>02</span>
              <p>
                <strong>Be easier to recognise</strong>
                <small>Communicate your brand through strong visuals.</small>
              </p>
            </div>

            <div>
              <span>03</span>
              <p>
                <strong>Stay consistent</strong>
                <small>Keep your brand message aligned across channels.</small>
              </p>
            </div>
          </div>
        </div>

        <div className="seo-showcase-visual">
          <div className="seo-design-card">
            <div className="seo-design-top">
              <span>BRAND STUDIO</span>
              <span>CREATIVE / 01</span>
            </div>

            <div className="seo-design-art">
              <span className="seo-art-circle" />
              <span className="seo-art-square" />
              <span className="seo-art-line" />
              <strong>
                MAKE
                <br />
                YOUR
                <br />
                MARK.
              </strong>
            </div>

            <div className="seo-design-bottom">
              <span>IDENTITY</span>
              <span>STRATEGY</span>
              <span>DESIGN</span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="seo-benefits">
        <div className="seo-section-heading">
          <span className="seo-section-label">THE VALUE WE FOCUS ON</span>
          <h2>More than just a service.</h2>
          <p>
            We focus on practical improvements that support your wider
            business and brand objectives.
          </p>
        </div>

        <div className="seo-benefits-grid">
          {benefits.map((benefit) => (
            <article className="seo-benefit-card" key={benefit.title}>
              <span>{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="seo-process">
        <div className="seo-process-heading">
          <span className="seo-section-label">HOW WE WORK</span>
          <h2>A clear process. Thoughtful execution.</h2>
          <p>
            Every project begins with understanding your business and
            agreeing on the right priorities.
          </p>
        </div>

        <div className="seo-process-grid">
          {process.map((step) => (
            <article className="seo-process-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SEO NOTE */}
      <section className="seo-note">
        <div className="seo-note-icon">✦</div>
        <div>
          <span className="seo-section-label">A NOTE ON SEO</span>
          <h2>Good SEO takes time and consistency.</h2>
          <p>
            Search engine rankings depend on many factors, including
            competition, website quality and search engine changes. We
            focus on sound optimisation practices and ongoing improvement,
            without promising instant rankings or guaranteed positions.
          </p>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S BUILD YOUR DIGITAL PRESENCE
          </span>

          <h2>
            Ready to give your
            <br />
            brand a stronger presence?
          </h2>

          <p>
            Tell us about your business and what you want to achieve. We
            would love to explore how we can help improve your search
            visibility and creative identity.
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