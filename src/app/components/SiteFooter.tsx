
import Link from "next/link";
import BrandLogo from "./BrandLogo";

type SiteFooterProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  message?: string;
};

export default function SiteFooter({
  eyebrow = "LET'S GET THINGS ORGANISED",
  heading = "Have a business requirement?",
  description = "Tell us what you need help with. We will discuss your requirement and explain how we can support you.",
  message = "Hello Digital Consultancies, I would like to know more about your services. Please share the details.",
}: SiteFooterProps) {
  const whatsapp =
    "https://wa.me/919625878336?text=" +
    encodeURIComponent(message);

  return (
    <>
      {/* COMMON CALL TO ACTION */}
      <section className="dc-cta">
        <div className="dc-cta-content">
          <span className="dc-cta-eyebrow">{eyebrow}</span>

          <h2>{heading}</h2>

          <p>{description}</p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="dc-cta-button"
          >
            Start a Conversation <span>↗</span>
          </a>
        </div>

        <div className="dc-cta-mark">
          <span>DC</span>
          <small>DIGITAL CONSULTANCIES</small>
          <i>✳</i>
        </div>
      </section>

      {/* COMMON WEBSITE FOOTER */}
      <footer className="dc-footer">
        <div className="dc-footer-top">
          <BrandLogo footer />

          <p>
            Practical business support, thoughtful digital solutions
            and services under one roof.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="dc-footer-contact"
          >
            Connect with us ↗
          </a>
        </div>

        <div className="dc-footer-bottom">
          <span>
            © Digital Consultancies. All rights reserved.
          </span>

          <Link href="/">
            Back to Home ↑
          </Link>
        </div>
      </footer>
    </>
  );
}
