import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import BrandLogo from "../../components/BrandLogo";

const WHATSAPP_NUMBER = "919625878336";

const enquiryLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Digital Consultancies, ${message}`
  )}`;

const services = [
  {
    number: "01",
    icon: "◈",
    title: "Android App Development",
    description:
      "Mobile applications designed to help your business connect with Android users through useful features and intuitive experiences.",
    points: ["Custom Android applications", "Business-focused features", "Customer-friendly interfaces"],
    tone: "blue",
  },
  {
    number: "02",
    icon: "✳",
    title: "iOS App Development",
    description:
      "Thoughtfully designed iPhone applications with a focus on simplicity, usability and a consistent experience.",
    points: ["iPhone application solutions", "Intuitive user experiences", "Custom functionality"],
    tone: "gold",
  },
  {
    number: "03",
    icon: "⌘",
    title: "Cross-Platform Apps",
    description:
      "Explore solutions that serve Android and iOS users through a coordinated application development approach.",
    points: ["Cross-platform planning", "Consistent app experience", "Shared functionality"],
    tone: "lavender",
  },
  {
    number: "04",
    icon: "✎",
    title: "UI/UX Design",
    description:
      "Create an application experience that feels natural to use, looks polished and makes navigation easier.",
    points: ["Interface design", "User journey planning", "Wireframes and screen layouts"],
    tone: "pink",
  },
  {
    number: "05",
    icon: "⚙",
    title: "Testing & Maintenance",
    description:
      "Prepare your application for users through testing, improvements and ongoing maintenance support.",
    points: ["Functionality testing", "Bug identification", "Updates and improvements"],
    tone: "blue",
  },
  {
    number: "06",
    icon: "↗",
    title: "Launch Support",
    description:
      "Get help preparing your application for release, with guidance around the launch process and next steps.",
    points: ["Launch preparation", "App store submission guidance", "Post-launch planning"],
    tone: "gold",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    description: "We discuss your idea, business goals, target users and required features.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "We map the application structure, user journey and visual direction.",
  },
  {
    number: "03",
    title: "Develop",
    description: "The application is developed according to the agreed project scope.",
  },
  {
    number: "04",
    title: "Test & Launch",
    description: "We review the application and discuss release and ongoing support.",
  },
];

const appIdeas = [
  "E-commerce and shopping apps",
  "Business and company apps",
  "Service booking applications",
  "Education and learning apps",
  "Customer engagement apps",
  "Custom app ideas",
];

export default function AppDevelopmentPage() {
  return (
    <main className="app-page">
      <SiteHeader />

      {/* HERO */}

      <section className="app-hero">
        <div className="app-container app-hero-layout">
          <div className="app-hero-copy">
            <span className="app-eyebrow">
              <span className="app-eyebrow-dot" />
              MOBILE APPLICATION DEVELOPMENT
            </span>

            <h1>
              Big ideas deserve
              <span> a place in their hands.</span>
            </h1>

            <p>
              Turn your business idea into a mobile experience. We help you
              explore Android, iOS and cross-platform application solutions
              built around your goals.
            </p>

            <div className="app-hero-buttons">
              <a
                href={enquiryLink("I would like to discuss a mobile application idea.")}
                target="_blank"
                rel="noopener noreferrer"
                className="app-button app-button-primary"
              >
                Let&apos;s Discuss Your Idea <span>↗</span>
              </a>

              <a href="#app-services" className="app-button app-button-light">
                Explore Services <span>↓</span>
              </a>
            </div>

            <div className="app-hero-note">
              <span>✦</span>
              <p>Android <i /> iOS <i /> Cross-platform</p>
            </div>
          </div>

          <div className="app-hero-art">
            <div className="app-art-orbit app-art-orbit-one" />
            <div className="app-art-orbit app-art-orbit-two" />

            <div className="app-floating-note app-note-top">
              <span>✦</span>
              Thoughtful design
            </div>

            <div className="app-phone app-phone-back">
              <div className="app-phone-notch" />
              <div className="app-phone-screen app-screen-back">
                <div className="app-screen-header">
                  <span>GOOD MORNING</span>
                  <b>09:41</b>
                </div>
                <div className="app-screen-profile">
                  <strong>Find your next favourite.</strong>
                  <span>Explore something new today.</span>
                </div>
                <div className="app-screen-image">
                  <div />
                  <span>Discover more</span>
                </div>
                <div className="app-screen-lines">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="app-screen-nav">
                  <span>⌂</span>
                  <span>♡</span>
                  <span>▦</span>
                  <span>○</span>
                </div>
              </div>
            </div>

            <div className="app-phone app-phone-front">
              <div className="app-phone-notch" />
              <div className="app-phone-screen app-screen-front">
                <div className="app-screen-header">
                  <span>YOUR BRAND</span>
                  <b>•••</b>
                </div>

                <div className="app-screen-welcome">
                  <span>WELCOME TO</span>
                  <strong>Something<br />wonderful.</strong>
                  <p>A better experience starts here.</p>
                  <div className="app-screen-cta">Get started ↗</div>
                </div>

                <div className="app-screen-feature">
                  <span>01</span>
                  <div>
                    <b>Made for you</b>
                    <i>Simple. Useful. Beautiful.</i>
                  </div>
                </div>

                <div className="app-screen-feature">
                  <span>02</span>
                  <div>
                    <b>Explore more</b>
                    <i>Your world, one tap away.</i>
                  </div>
                </div>
              </div>
            </div>

            <div className="app-floating-note app-note-bottom">
              <span>✳</span>
              Designed around your users
            </div>

            <div className="app-art-spark app-spark-one">✦</div>
            <div className="app-art-spark app-spark-two">✧</div>
          </div>
        </div>

        <div className="app-hero-bottom">
          <div className="app-container app-hero-bottom-inner">
            <span>IDEA</span>
            <i />
            <span>DESIGN</span>
            <i />
            <span>DEVELOPMENT</span>
            <i />
            <span>LAUNCH</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="app-intro app-section">
        <div className="app-container app-intro-layout">
          <div>
            <span className="app-eyebrow">YOUR IDEA, OUR APPROACH</span>
            <h2>
              More than an app.
              <span> An experience people remember.</span>
            </h2>
          </div>

          <div className="app-intro-copy">
            <p>
              A well-planned mobile application can make it easier for
              customers to discover your business, access your services and
              interact with your brand.
            </p>
            <p>
              We start by understanding what you want to build. From the
              platform and features to the design and launch requirements,
              the approach is shaped around your project.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="app-services app-section" id="app-services">
        <div className="app-container">
          <div className="app-section-heading">
            <span className="app-eyebrow">WHAT WE CAN HELP YOU BUILD</span>
            <h2>
              Every part of your
              <span> app journey, considered.</span>
            </h2>
            <p>
              Explore the services that can help take your mobile application
              from an early idea to a launch-ready product.
            </p>
          </div>

          <div className="app-services-grid">
            {services.map((service) => (
              <article
                className={`app-service-card app-tone-${service.tone}`}
                key={service.number}
              >
                <div className="app-service-top">
                  <span className="app-service-icon">{service.icon}</span>
                  <span className="app-service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <span>✦</span>
                      {point}
                    </li>
                  ))}
                </ul>

                <a
                  href={enquiryLink(`I am interested in ${service.title}. Please share more details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discuss this service <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APP IDEAS */}

      <section className="app-ideas app-section">
        <div className="app-container app-ideas-layout">
          <div className="app-ideas-copy">
            <span className="app-eyebrow">WHAT ARE YOU IMAGINING?</span>
            <h2>
              Your idea doesn&apos; t
              <span> need to fit a template.</span>
            </h2>
            <p>
              From a simple business application to a feature-rich customer
              platform, every project begins with understanding the problem
              you want your app to solve.
            </p>

            <a
              href={enquiryLink("I have a custom mobile application idea and would like to discuss it.")}
              target="_blank"
              rel="noopener noreferrer"
              className="app-button app-button-primary"
            >
              Tell Us Your Idea <span>↗</span>
            </a>
          </div>

          <div className="app-ideas-panel">
            <div className="app-ideas-panel-heading">
              <span>IDEAS WE CAN EXPLORE</span>
              <span>✳</span>
            </div>

            {appIdeas.map((idea, index) => (
              <div className="app-idea-row" key={idea}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{idea}</strong>
                <span>↗</span>
              </div>
            ))}

            <div className="app-ideas-footer">
              Have something different in mind? We&apos;d love to hear it.
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section className="app-process app-section">
        <div className="app-container">
          <div className="app-section-heading">
            <span className="app-eyebrow">HOW WE APPROACH YOUR PROJECT</span>
            <h2>
              A clear path from
              <span> concept to creation.</span>
            </h2>
            <p>
              A structured process helps keep the project focused, organised
              and aligned with your requirements.
            </p>
          </div>

          <div className="app-process-grid">
            {steps.map((step) => (
              <article className="app-process-step" key={step.number}>
                <span className="app-process-number">{step.number}</span>
                <div className="app-process-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - KEEPING ORIGINAL TAX DESIGN */}

      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S CREATE SOMETHING USEFUL
          </span>

          <h2>
            Have an app idea?
            <br />
            Let&apos;s bring it to life.
          </h2>

          <p>
            Tell us what you are imagining, who your application is for and
            what you want it to achieve. Let&apos;s start with a conversation
            about your idea.
          </p>

          <a
            href={enquiryLink("I have a mobile app idea and would like to discuss it with your team.")}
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

      {/* FOOTER - KEEPING ORIGINAL TAX DESIGN */}

      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={enquiryLink("I would like to know more about your services.")}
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