import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import BrandLogo from "../../components/BrandLogo";

const whatsapp =
  "https://wa.me/919625878336?text=" +
  encodeURIComponent(
    "Hello Digital Consultancies, I would like to enquire about Video Graphics & Editing services. Please share the details."
  );

const services = [
  {
    number: "01",
    icon: "🎬",
    title: "Promotional & Brand Videos",
    description:
      "Professional promotional videos that introduce your business, communicate your message and build brand awareness.",
    points: [
      "Business promotional videos",
      "Brand introduction videos",
      "Campaign and advertising videos",
    ],
  },
  {
    number: "02",
    icon: "📱",
    title: "Reels & Short-Form Videos",
    description:
      "Engaging short videos designed for social media platforms and today's fast-scrolling audiences.",
    points: [
      "Instagram Reels",
      "YouTube Shorts",
      "Facebook short videos",
    ],
  },
  {
    number: "03",
    icon: "🛍️",
    title: "Product Showcase Videos",
    description:
      "Showcase your products through attractive videos that highlight features, benefits and details.",
    points: [
      "Product presentation videos",
      "Feature highlights",
      "Promotional product edits",
    ],
  },
  {
    number: "04",
    icon: "✨",
    title: "Motion Graphics & Animation",
    description:
      "Bring your ideas to life with animated elements, motion graphics and visually engaging effects.",
    points: [
      "Animated text and titles",
      "Motion graphic elements",
      "Logo animation",
    ],
  },
  {
    number: "05",
    icon: "✂️",
    title: "Professional Video Editing",
    description:
      "Turn raw footage into polished content with clean cuts, transitions, sound and visual enhancements.",
    points: [
      "Video trimming and sequencing",
      "Transitions and visual effects",
      "Music and audio synchronisation",
    ],
  },
  {
    number: "06",
    icon: "📢",
    title: "Social Media Ad Creatives",
    description:
      "Create compelling video advertisements to support your digital marketing and brand campaigns.",
    points: [
      "Social media video ads",
      "Campaign creatives",
      "Platform-ready video formats",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Share Your Idea",
    description:
      "Tell us about your brand, video requirements, audience and the platform where you plan to publish.",
  },
  {
    number: "02",
    title: "Discuss the Concept",
    description:
      "We understand your creative direction, references, content and expected deliverables.",
  },
  {
    number: "03",
    title: "Creation & Editing",
    description:
      "Your video is developed and edited according to the agreed creative brief.",
  },
  {
    number: "04",
    title: "Review & Delivery",
    description:
      "Review the final output and receive your agreed video deliverables.",
  },
];

export default function VideoGraphicsPage() {
  return (
    <main className="video-page">
      <SiteHeader />

      <section className="video-hero">
        <div className="video-hero-glow video-glow-one" />
        <div className="video-hero-glow video-glow-two" />

        <div className="video-container video-hero-grid">
          <div className="video-hero-content">
            <span className="video-eyebrow">
              CREATIVE PRODUCTION & VIDEO EDITING
            </span>

            <h1>
              Make Your Brand
              <span> Move, Inspire & Connect.</span>
            </h1>

            <p>
              From engaging social media reels to professional promotional
              videos, we help transform your ideas into impactful visual
              content.
            </p>

            <div className="video-hero-actions">
              <a href={whatsapp} target="_blank" rel="noreferrer">
                Discuss Your Project <span>↗</span>
              </a>

              <Link href="/#services">Explore Our Services</Link>
            </div>

            <div className="video-hero-tags">
              <span>Video Editing</span>
              <span>Reels & Shorts</span>
              <span>Motion Graphics</span>
            </div>
          </div>

          <div className="video-visual">
            <div className="video-preview-card">
              <div className="video-preview-top">
                <span>CREATIVE STUDIO</span>
                <span className="video-live-dot">●</span>
              </div>

              <div className="video-preview-screen">
                <div className="video-play-button">▶</div>
                <span className="video-screen-label">
                  YOUR STORY. OUR CREATIVITY.
                </span>
                <div className="video-screen-shape video-shape-one" />
                <div className="video-screen-shape video-shape-two" />
              </div>

              <div className="video-timeline">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="video-preview-bottom">
                <span>CREATIVE IDEAS</span>
                <span>VISUAL IMPACT</span>
              </div>
            </div>

            <div className="video-floating-note">
              <span>✦</span>
              Content that connects
            </div>
          </div>
        </div>
      </section>

      <section className="video-intro">
        <div className="video-container video-intro-grid">
          <div>
            <span className="video-eyebrow">OUR CREATIVE APPROACH</span>
            <h2>
              More Than Just
              <span> Editing a Video.</span>
            </h2>
          </div>

          <p>
            Great video content combines storytelling, design and strategy.
            We help businesses create visual content that communicates clearly,
            presents products effectively and gives their brand a consistent
            digital identity.
          </p>
        </div>
      </section>

      <section className="video-services-section">
        <div className="video-container">
          <div className="video-section-heading">
            <span className="video-eyebrow">WHAT WE OFFER</span>
            <h2>
              Creative Services for
              <span> Every Frame.</span>
            </h2>
            <p>
              Video solutions for businesses, creators, products and digital
              campaigns.
            </p>
          </div>

          <div className="video-service-grid">
            {services.map((service, index) => (
              <article
                className={`video-service-card video-card-${index + 1}`}
                key={service.number}
              >
                <div className="video-card-top">
                  <span className="video-card-icon">{service.icon}</span>
                  <span className="video-card-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <span>✦</span> {point}
                    </li>
                  ))}
                </ul>

                <a href={whatsapp} target="_blank" rel="noreferrer">
                  Enquire About This Service <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="video-platform-section">
        <div className="video-container video-platform-content">
          <div>
            <span className="video-eyebrow">CONTENT FOR DIGITAL PLATFORMS</span>
            <h2>
              One Creative Idea.
              <span> Multiple Platforms.</span>
            </h2>
            <p>
              We help prepare video content in suitable formats for your
              preferred digital channels.
            </p>
          </div>

          <div className="video-platform-list">
            <span>Instagram</span>
            <span>YouTube</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
            <span>Websites</span>
            <span>Digital Advertisements</span>
          </div>
        </div>
      </section>

      <section className="video-process-section">
        <div className="video-container">
          <div className="video-section-heading">
            <span className="video-eyebrow">HOW WE WORK</span>
            <h2>
              From Your Idea
              <span> to the Final Frame.</span>
            </h2>
            <p>A clear and collaborative process for every creative project.</p>
          </div>

          <div className="video-process-grid">
            {process.map((step) => (
              <article className="video-process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S CREATE SOMETHING
          </span>

          <h2>
            Have a Video Idea?
            <br />
            Let&apos;s Bring It to Life.
          </h2>

          <p>
            Tell us what you want to create. Let&apos;s discuss your requirements
            and explore the right creative solution for your brand.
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