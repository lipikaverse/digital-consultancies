import SiteHeader from "../../components/SiteHeader";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

const whatsappBase = "https://wa.me/919625878336?text=";

const categories = [
  {
    number: "01",
    icon: "✳",
    title: "Garments & Fashion",
    description:
      "Explore bulk sourcing possibilities across apparel, fashion essentials and clothing categories.",
    examples: [
      "Men's clothing",
      "Women's clothing",
      "Kids' wear",
      "Fashion accessories",
    ],
    color: "lavender",
  },
  {
    number: "02",
    icon: "◈",
    title: "Footwear",
    description:
      "Enquire about bulk footwear sourcing for retail businesses, distributors and resellers.",
    examples: [
      "Casual footwear",
      "Formal footwear",
      "Sports footwear",
      "Everyday footwear",
    ],
    color: "blue",
  },
  {
    number: "03",
    icon: "⌂",
    title: "Home & Kitchen",
    description:
      "Discover sourcing opportunities for everyday home essentials and kitchen-related products.",
    examples: [
      "Kitchen essentials",
      "Home utility products",
      "Storage solutions",
      "Home accessories",
    ],
    color: "champagne",
  },
  {
    number: "04",
    icon: "✿",
    title: "Beauty & Personal Care",
    description:
      "Enquire about bulk product sourcing opportunities in beauty, grooming and personal care.",
    examples: [
      "Personal care essentials",
      "Beauty accessories",
      "Grooming products",
      "Daily-use products",
    ],
    color: "blush",
  },
  {
    number: "05",
    icon: "⌁",
    title: "Electronics Accessories",
    description:
      "Explore bulk sourcing options for accessories and useful electronic add-ons.",
    examples: [
      "Mobile accessories",
      "Computer accessories",
      "Charging accessories",
      "Everyday tech essentials",
    ],
    color: "blue",
  },
  {
    number: "06",
    icon: "▦",
    title: "General Trading Products",
    description:
      "Discuss sourcing requirements across a variety of general merchandise and trading categories.",
    examples: [
      "Retail merchandise",
      "Daily-use products",
      "Business essentials",
      "Custom sourcing enquiries",
    ],
    color: "lavender",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us which category you are interested in, your approximate quantity and your business requirements.",
  },
  {
    number: "02",
    title: "Discuss Sourcing",
    description:
      "We discuss your requirement and explore suitable sourcing possibilities.",
  },
  {
    number: "03",
    title: "Review the Details",
    description:
      "We communicate the available options, specifications, pricing and other relevant details for your enquiry.",
  },
  {
    number: "04",
    title: "Take It Forward",
    description:
      "Once the requirements are mutually understood, we discuss the next steps for your bulk order.",
  },
];

function enquiryLink(category: string) {
  const message = `Hello Digital Consultancies, I am interested in bulk sourcing for ${category}. Please share more information about the available options and enquiry process.`;

  return whatsappBase + encodeURIComponent(message);
}

export default function BulkProductsPage() {
  return (
    <main className="bulk-page">
      <SiteHeader />

      {/* HERO SECTION */}
      <section className="bulk-hero">
        <div className="bulk-hero-content">
          <span className="bulk-eyebrow">
            <span />
            BULK SOURCING & BUSINESS ENQUIRIES
          </span>

          <h1>
            Your products.
            <br />
            <span>Our sourcing network.</span>
          </h1>

          <p>
            Looking for products in bulk for your business? Explore
            different product categories and connect with us to discuss
            your sourcing requirements.
          </p>

          <div className="bulk-hero-actions">
            <a
              href={enquiryLink("bulk sourcing")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss Your Requirement <span>↗</span>
            </a>

            <a href="#bulk-categories" className="bulk-text-link">
              Explore Categories ↓
            </a>
          </div>

          <div className="bulk-hero-tags">
            <span>Bulk Enquiries</span>
            <span>Category-Based Sourcing</span>
            <span>Business-to-Business</span>
          </div>
        </div>

        <div className="bulk-hero-visual">
          <div className="bulk-hero-photo" />

          <div className="bulk-photo-card">
            <span>YOUR BUSINESS REQUIREMENT</span>
            <strong>
              One enquiry.
              <br />
              Multiple possibilities.
            </strong>
            <small>Let&apos;s discuss what you need.</small>
          </div>

          <div className="bulk-hero-bubble">
            <span>✳</span>
            MADE FOR
            <br />
            BUSINESSES
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bulk-intro">
        <div>
          <span className="bulk-section-label">
            A WORLD OF CATEGORIES
          </span>
          <h2>
            From everyday essentials
            <br />
            to specialised requirements.
          </h2>
        </div>

        <p>
          Whether you are a retailer, reseller, distributor or business
          owner, tell us what you are looking for. We welcome enquiries
          across multiple product categories and requirements.
        </p>
      </section>

      {/* CATEGORIES */}
      <section className="bulk-categories" id="bulk-categories">
        <div className="bulk-section-heading">
          <span className="bulk-section-label">
            EXPLORE OUR CATEGORIES
          </span>

          <h2>
            What are you looking
            <br />
            to source in bulk?
          </h2>

          <p>
            Choose a category to start a conversation about your
            requirements.
          </p>
        </div>

        <div className="bulk-category-grid">
          {categories.map((category) => (
            <article
              className={`bulk-category-card bulk-${category.color}`}
              key={category.number}
            >
              <div className="bulk-category-top">
                <span className="bulk-category-icon">
                  {category.icon}
                </span>

                <span className="bulk-category-number">
                  {category.number}
                </span>
              </div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <div className="bulk-example-label">
                EXAMPLE PRODUCT AREAS
              </div>

              <ul>
                {category.examples.map((example) => (
                  <li key={example}>
                    <span>✓</span>
                    {example}
                  </li>
                ))}
              </ul>

              <a
                href={enquiryLink(category.title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire About This Category <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        {/* CUSTOM CATEGORY */}
        <div className="bulk-custom-category">
          <div className="bulk-custom-icon">＋</div>

          <div>
            <span className="bulk-section-label">
              HAVE SOMETHING ELSE IN MIND?
            </span>

            <h3>Your product — just ask.</h3>

            <p>
              Cannot find your product category here? Share your
              requirement with us. We are open to discussing other
              product and manufacturing-related enquiries.
            </p>
          </div>

          <a
            href={enquiryLink("a custom product requirement")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Share Your Requirement ↗
          </a>
        </div>
      </section>

      {/* TARGET AUDIENCE */}
      <section className="bulk-audience">
        <div className="bulk-audience-content">
          <span className="bulk-section-label">
            WHO CAN CONNECT WITH US?
          </span>

          <h2>
            Building a business?
            <br />
            Let&apos;s explore possibilities.
          </h2>

          <p>
            Our bulk enquiry section is designed for businesses and
            professionals looking to explore product sourcing
            opportunities.
          </p>
        </div>

        <div className="bulk-audience-grid">
          <div>
            <span>01</span>
            <strong>Retailers</strong>
            <p>Looking for products to serve your customers.</p>
          </div>

          <div>
            <span>02</span>
            <strong>Resellers</strong>
            <p>Exploring product opportunities for resale.</p>
          </div>

          <div>
            <span>03</span>
            <strong>Distributors</strong>
            <p>Interested in discussing bulk requirements.</p>
          </div>

          <div>
            <span>04</span>
            <strong>Growing Brands</strong>
            <p>Exploring sourcing for business expansion.</p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bulk-process">
        <div className="bulk-section-heading">
          <span className="bulk-section-label">
            SIMPLE & TRANSPARENT
          </span>

          <h2>How the enquiry process works.</h2>

          <p>
            A straightforward conversation to understand your bulk
            requirement and discuss the possibilities.
          </p>
        </div>

        <div className="bulk-process-grid">
          {steps.map((step) => (
            <article
              className="bulk-process-card"
              key={step.number}
            >
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}
      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S TALK BUSINESS
          </span>

          <h2>
            Have a bulk requirement?
            <br />
            Let&apos;s start with a conversation.
          </h2>

          <p>
            Share your product category, estimated quantity and any
            important specifications. Our team can discuss your enquiry
            with you.
          </p>

          <a
            href={enquiryLink("a bulk product requirement")}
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
            href={enquiryLink("bulk products")}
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