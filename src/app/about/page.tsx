
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import BrandLogo from "../components/BrandLogo";

const WHATSAPP_NUMBER = "919625878336";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const values = [
  {
    number: "01",
    icon: "✦",
    title: "One Place, Multiple Solutions",
    description:
      "From e-commerce management and digital marketing to website development and business support, we bring essential services together under one roof.",
  },
  {
    number: "02",
    icon: "◇",
    title: "Practical & Purposeful",
    description:
      "We focus on understanding your requirements and providing solutions that serve a real business purpose.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Growth-Focused Approach",
    description:
      "We believe in continuous improvement, thoughtful execution and helping businesses build a stronger digital presence.",
  },
  {
    number: "04",
    icon: "◎",
    title: "A Collaborative Partnership",
    description:
      "We value clear communication and work with businesses to understand their goals, challenges and priorities.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "We listen to your requirements, understand your business and identify the support you need.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We organise the requirements and identify a practical direction for the work.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "We work on the agreed tasks with attention to detail, consistency and quality.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We review progress and identify opportunities for improvement and future growth.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteHeader />

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">GET TO KNOW US</span>

          <h1>
            More than services.
            <br />
            <span>A partner in your growth.</span>
          </h1>

          <p>
            At Digital Consultancies, we bring digital solutions and
            practical business support together to help businesses
            establish, manage and grow with confidence.
          </p>

          <div className="about-hero-actions">
            <Link href="/contact" className="about-primary-button">
              Let&apos;s Talk <span>↗</span>
            </Link>

            <a href="#our-story" className="about-secondary-button">
              Discover Our Story <span>↓</span>
            </a>
          </div>

          <div className="about-hero-note">
            <span>✦</span>
            Strategy · Creativity · Digital Growth
          </div>
        </div>

        {/* CLEAN HERO VISUAL — NO FLOATING CARDS */}
        <div className="about-hero-visual">
          <div className="about-visual-main">
            <div className="about-visual-top">
              <span className="about-visual-symbol">✳</span>
              <span className="about-visual-small">
                DIGITAL CONSULTANCIES
              </span>
            </div>

            <div className="about-visual-center">
              <span className="about-visual-overline">
                YOUR VISION. OUR SUPPORT.
              </span>

              <h2>
                Ideas into
                <br />
                <span>action.</span>
              </h2>

              <p>
                Building possibilities,
                <br />
                one business at a time.
              </p>
            </div>

            <div className="about-visual-bottom">
              <span>01 — 04</span>
              <span>THOUGHTFUL BUSINESS SOLUTIONS</span>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story" id="our-story">
        <div className="about-story-heading">
          <span className="about-eyebrow">OUR STORY</span>

          <h2>
            Helping businesses move
            <br />
            <span>forward with clarity.</span>
          </h2>

          <div className="about-story-decoration">✳</div>
        </div>

        <div className="about-story-content">
          <p>
            Every business has a vision. But turning that vision into
            something meaningful takes the right support, planning and
            consistent effort.
          </p>

          <p>
            Digital Consultancies was created with a simple idea: make
            essential digital and business services accessible in one
            place. We aim to simplify the work behind building and
            managing a business so that business owners can focus on
            what they do best.
          </p>

          <p>
            Whether you are starting something new, strengthening your
            online presence or looking for ongoing operational support,
            we aim to understand your requirements and help you take
            the next step.
          </p>

          <Link href="/contact" className="about-story-link">
            Let&apos;s discuss your business <span>↗</span>
          </Link>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <article className="about-purpose-card about-mission">
          <span className="about-purpose-icon">✦</span>
          <span className="about-eyebrow">OUR MISSION</span>

          <h2>
            Making business support simpler and more accessible.
          </h2>

          <p>
            Our mission is to provide practical digital and business
            solutions that help businesses manage their requirements,
            strengthen their presence and work towards their goals.
          </p>

          <span className="about-purpose-number">01</span>
        </article>

        <article className="about-purpose-card about-vision">
          <span className="about-purpose-icon">◇</span>
          <span className="about-eyebrow">OUR VISION</span>

          <h2>
            Becoming a trusted partner in every stage of growth.
          </h2>

          <p>
            We envision a business environment where organisations
            can find dependable support, thoughtful solutions and
            opportunities to grow — all under one roof.
          </p>

          <span className="about-purpose-number">02</span>
        </article>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-eyebrow">
            WHY DIGITAL CONSULTANCIES
          </span>

          <h2>
            Support that works
            <br />
            <span>around your business.</span>
          </h2>

          <p>
            We believe good business support starts with understanding
            what you actually need.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value-card" key={value.number}>
              <div className="about-value-top">
                <span className="about-value-icon">{value.icon}</span>
                <span className="about-value-number">{value.number}</span>
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>

              <div className="about-value-line" />
            </article>
          ))}
        </div>
      </section>

      {/* OUR LEADERSHIP */}
      <section className="about-leadership">
        <div className="about-leadership-heading">
          <span className="about-eyebrow">
            THE PEOPLE BEHIND THE WORK
          </span>

          <h2>
            Leadership with
            <br />
            <span>a purpose.</span>
          </h2>

          <p>
            A growing team, working towards one shared goal:
            helping businesses move forward.
          </p>
        </div>

        <div className="about-leadership-grid">
          <article className="about-leader-card about-leader-ceo">
            <div className="about-leader-avatar">HB</div>

            <div>
              <span className="about-leader-role">
                CHIEF EXECUTIVE OFFICER
              </span>

              <h3>Hardik Bhalla</h3>

              <p>
                Leading the vision and direction of Digital Consultancies,
                with a focus on building meaningful business solutions
                and long-term opportunities.
              </p>
            </div>
          </article>

          <article className="about-leader-card about-leader-team">
            <div className="about-leader-avatar">LG</div>

            <div>
              <span className="about-leader-role">TEAM LEAD</span>

              <h3>Lipika Goswami</h3>

              <p>
                Supporting team coordination and execution, with a focus
                on organised workflows, digital solutions and delivering
                work aligned with business requirements.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach">
        <div className="about-section-heading">
          <span className="about-eyebrow">HOW WE WORK</span>

          <h2>
            A clear approach.
            <br />
            <span>Purposeful execution.</span>
          </h2>

          <p>
            Every project starts with understanding. Here is how we
            approach the work.
          </p>
        </div>

        <div className="about-approach-grid">
          {approach.map((step, index) => (
            <article className="about-approach-card" key={step.number}>
              <span className="about-approach-number">
                {step.number}
              </span>

              <div className="about-approach-line">
                {index !== approach.length - 1 && <span />}
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA — SAME TAX PAGE DESIGN */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S BUILD SOMETHING TOGETHER
          </span>

          <h2>
            Have a business
            <br />
            goal in mind?
          </h2>

          <p>
            Tell us what you are looking to achieve. Let&apos;s discuss
            your requirements and explore how Digital Consultancies
            can support your next step.
          </p>

          <a
            href={whatsappLink(
              "Hello Digital Consultancies, I would like to discuss my business requirements."
            )}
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

      {/* FOOTER — SAME TAX PAGE DESIGN */}
      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={whatsappLink(
              "Hello Digital Consultancies, I would like to connect with your team."
            )}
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
