
import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsappBase = "https://wa.me/919625878336?text=";

function enquiryLink(topic: string) {
  const message = `Hello Digital Consultancies, I would like to know more about your ${topic} support. Please share the details.`;
  return whatsappBase + encodeURIComponent(message);
}

const services = [
  {
    number: "01",
    icon: "▤",
    title: "GST Registration Assistance",
    description:
      "Get guidance and documentation support when preparing for GST registration for your business.",
    points: [
      "Registration process guidance",
      "Document checklist assistance",
      "Basic application preparation support",
    ],
    color: "lavender",
  },
  {
    number: "02",
    icon: "↗",
    title: "GST Return Filing Support",
    description:
      "Organise your business information and records to support the GST return preparation and filing process.",
    points: [
      "Sales and purchase data organisation",
      "Invoice and transaction records",
      "Coordination with qualified tax professionals",
    ],
    color: "blue",
  },
  {
    number: "03",
    icon: "▧",
    title: "GST Documentation",
    description:
      "Keep essential GST-related business documents organised and easier to access when required.",
    points: [
      "Invoice documentation",
      "Purchase and sales records",
      "GST-related document organisation",
    ],
    color: "champagne",
  },
  {
    number: "04",
    icon: "⌂",
    title: "Business Compliance Assistance",
    description:
      "Understand common business documentation requirements and get support in organising the relevant records.",
    points: [
      "Business document coordination",
      "Compliance-related checklists",
      "Record organisation support",
    ],
    color: "blush",
  },
  {
    number: "05",
    icon: "▦",
    title: "Invoicing & Bookkeeping Coordination",
    description:
      "Bring structure to routine business records with assistance in organising invoices and transaction information.",
    points: [
      "Sales and purchase record organisation",
      "Invoice tracking support",
      "Basic bookkeeping coordination",
    ],
    color: "blue",
  },
  {
    number: "06",
    icon: "✳",
    title: "Business Documentation Support",
    description:
      "Get help organising the everyday business documents that support smoother business administration.",
    points: [
      "Business information documentation",
      "Document preparation assistance",
      "Organised digital records",
    ],
    color: "lavender",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us About Your Business",
    description:
      "Share your business type, current requirements and the kind of support you are looking for.",
  },
  {
    number: "02",
    title: "Understand the Requirement",
    description:
      "We discuss the relevant documentation, information and coordination needed for your requirement.",
  },
  {
    number: "03",
    title: "Organise the Documents",
    description:
      "We help organise the available information and documentation for the next steps.",
  },
  {
    number: "04",
    title: "Move Forward with Clarity",
    description:
      "Where professional tax or statutory services are required, we help coordinate the next steps with an appropriately qualified professional.",
  },
];

export default function TaxSupportPage() {
  return (
    <main className="tax-page">
      {/* SHARED WEBSITE HEADER */}
      <SiteHeader />

      {/* HERO SECTION */}
      <section className="tax-hero">
        <div className="tax-hero-content">
          <span className="tax-eyebrow">
            <span />
            TAX & BUSINESS COMPLIANCE SUPPORT
          </span>

          <h1>
            Business paperwork,
            <br />
            <span>made more manageable.</span>
          </h1>

          <p>
            From GST-related documentation to business record
            organisation, get practical support to keep your essential
            business information in order.
          </p>

          <div className="tax-hero-actions">
            <a
              href={enquiryLink("tax and compliance")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss Your Requirement <span>↗</span>
            </a>

            <a href="#tax-services" className="tax-secondary-link">
              Explore Our Support ↓
            </a>
          </div>

          <div className="tax-hero-tags">
            <span>GST Documentation</span>
            <span>Business Records</span>
            <span>Compliance Assistance</span>
          </div>
        </div>

        <div className="tax-hero-visual">
          <div className="tax-hero-image" />

          <div className="tax-hero-note">
            <span>YOUR BUSINESS DESERVES</span>
            <strong>Clarity in every detail.</strong>
            <small>Organised records. Better coordination.</small>
          </div>

          <div className="tax-hero-stamp">
            <span>✳</span>
            BUSINESS
            <br />
            SUPPORT
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="tax-intro">
        <div>
          <span className="tax-section-label">
            SUPPORT BEHIND THE SCENES
          </span>

          <h2>
            Spend less time
            <br />
            sorting paperwork.
          </h2>
        </div>

        <p>
          Managing a business involves more than serving customers.
          Invoices, records and important documents all need attention.
          We help bring structure to these everyday administrative
          requirements so you can focus on running your business.
        </p>
      </section>

      {/* SERVICES SECTION */}
      <section className="tax-services" id="tax-services">
        <div className="tax-section-heading">
          <span className="tax-section-label">
            WHAT WE CAN HELP WITH
          </span>

          <h2>
            Practical support for
            <br />
            everyday business needs.
          </h2>

          <p>
            Explore the areas where our documentation and coordination
            support can help your business stay organised.
          </p>
        </div>

        <div className="tax-service-grid">
          {services.map((service) => (
            <article
              className={`tax-service-card tax-${service.color}`}
              key={service.number}
            >
              <div className="tax-card-top">
                <span className="tax-card-icon">
                  {service.icon}
                </span>

                <span className="tax-card-number">
                  {service.number}
                </span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="tax-includes-label">
                SUPPORT MAY INCLUDE
              </div>

              <ul>
                {service.points.map((point) => (
                  <li key={point}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={enquiryLink(service.title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire About This <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* HIGHLIGHT SECTION */}
      <section className="tax-highlight">
        <div className="tax-highlight-copy">
          <span className="tax-section-label">
            A MORE ORGANISED APPROACH
          </span>

          <h2>
            Good records make
            <br />
            business easier to manage.
          </h2>

          <p>
            Keeping invoices, transaction details and important
            documents organised can make routine business administration
            more manageable and help you prepare for professional
            consultations when needed.
          </p>

          <a
            href={enquiryLink("business documentation")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to Our Team <span>↗</span>
          </a>
        </div>

        <div className="tax-highlight-points">
          <div>
            <span>01</span>
            <strong>Organised Information</strong>
            <p>
              Keep important business details structured and accessible.
            </p>
          </div>

          <div>
            <span>02</span>
            <strong>Clear Documentation</strong>
            <p>
              Bring essential records together in a more organised way.
            </p>
          </div>

          <div>
            <span>03</span>
            <strong>Better Coordination</strong>
            <p>
              Know what information is needed for your next steps.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="tax-process">
        <div className="tax-section-heading">
          <span className="tax-section-label">HOW WE WORK</span>

          <h2>A straightforward support process.</h2>

          <p>
            We start by understanding your requirement and help you
            organise the information needed to move forward.
          </p>
        </div>

        <div className="tax-process-grid">
          {steps.map((step) => (
            <article
              className="tax-process-card"
              key={step.number}
            >
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL SERVICES NOTE */}
      <section className="tax-note">
        <div className="tax-note-icon">i</div>

        <div>
          <strong>
            A note about professional tax services
          </strong>

          <p>
            Digital Consultancies provides business documentation,
            administrative and coordination support. Statutory tax
            advice, certification and regulated filing services, where
            required, should be handled by an appropriately qualified
            tax professional. The exact scope of support will be
            discussed before proceeding.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S GET THINGS ORGANISED
          </span>

          <h2>
            Have a business
            <br />
            documentation requirement?
          </h2>

          <p>
            Tell us what you need help with. We will discuss your
            requirement and explain how we can support you.
          </p>

          <a
            href={enquiryLink("business tax and compliance support")}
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

      {/* FOOTER */}
      <footer className="tax-footer">
        <div className="tax-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={enquiryLink("tax and compliance support")}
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
