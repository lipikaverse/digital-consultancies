
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import BrandLogo from "../components/BrandLogo";

const WHATSAPP_NUMBER = "919625878336";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const business = formData.get("business") as string;
    const email = formData.get("email") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    const whatsappMessage = `Hello Digital Consultancies!

I would like to enquire about your services.

Name: ${name}
Business Name: ${business || "Not provided"}
Email: ${email}
Service Required: ${service}

My Requirement:
${message}

Please get in touch with me. Thank you!`;

    window.open(
      whatsappLink(whatsappMessage),
      "_blank",
      "noopener,noreferrer"
    );

    setSubmitted(true);
    form.reset();
  };

  return (
    <main>
      <SiteHeader />

      {/* CONTACT PAGE INTRO */}

      <section className="dc-contact-section">
        <div className="container">
          <div className="section-heading-wrap">
            <span className="eyebrow">LET&apos;S CONNECT</span>

            <h1 className="section-heading">
              Let&apos;s talk about your next big idea.
            </h1>

            <p>
              Whether you need digital solutions, business support or help
              growing your online presence, we would love to hear from you.
              Tell us what you have in mind.
            </p>
          </div>

          {/* CONTACT DETAILS AND ENQUIRY FORM */}

          <div className="dc-contact-grid">
            <div className="dc-contact-info">
              <span className="eyebrow">GET IN TOUCH</span>

              <h2 className="section-heading">
                Tell us what your business needs.
              </h2>

              <p>
                Have a project in mind or looking for the right business
                support? Share your requirements with us. We&apos;ll be happy
                to discuss how Digital Consultancies can help.
              </p>

              <div className="dc-contact-method">
                <span className="dc-contact-method-icon">✦</span>

                <div>
                  <strong>WhatsApp Enquiries</strong>

                  <a
                    href={whatsappLink(
                      "Hello Digital Consultancies, I would like to enquire about your services."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 96258 78336 ↗
                  </a>
                </div>
              </div>

              <div className="dc-contact-method">
                <span className="dc-contact-method-icon">✉</span>

                <div>
                  <strong>Email Enquiries</strong>
                  <span>Official business email coming soon</span>
                </div>
              </div>

              <div className="dc-contact-note">
                <span>✦</span>
                We aim to understand your requirements before suggesting
                the right service.
              </div>
            </div>

            <form
              className="dc-contact-form"
              onSubmit={handleContactSubmit}
            >
              <div className="dc-contact-form-heading">
                <span>PROJECT ENQUIRY</span>

                <h3>Let&apos;s get started.</h3>

                <p>
                  Fill in the details below to send us your enquiry.
                </p>
              </div>

              <div className="dc-contact-fields">
                <label>
                  Full Name *
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  Business Name
                  <input
                    type="text"
                    name="business"
                    placeholder="Your business or brand name"
                    autoComplete="organization"
                  />
                </label>

                <label>
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                  />
                </label>

                <label>
                  Service Required *
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>
                      Select a service
                    </option>

                    <option>E-commerce Account Management</option>
                    <option>Quick Commerce Management</option>
                    <option>Digital Marketing & Ads</option>
                    <option>Website Development</option>
                    <option>Android & iOS App Development</option>
                    <option>SEO & Graphics</option>
                    <option>Video Graphics & Editing</option>
                    <option>Bulk & Manufacturing Products</option>
                    <option>Tax & Compliance Support</option>
                    <option>Multiple Services</option>
                    <option>Other Requirement</option>
                  </select>
                </label>

                <label className="dc-contact-message-field">
                  Tell us about your requirement *
                  <textarea
                    name="message"
                    placeholder="Describe your project or business requirements..."
                    rows={5}
                    required
                  />
                </label>
              </div>

              <button type="submit" className="dc-contact-submit">
                <WhatsAppIcon size={19} />
                Send Enquiry on WhatsApp
                <span>↗</span>
              </button>

              <p className="dc-contact-form-note">
                Your enquiry will open in WhatsApp with your details
                pre-filled. You can review it before sending.
              </p>

              {submitted && (
                <p className="dc-contact-form-note">
                  WhatsApp has been opened. Please review your enquiry
                  and send the message to complete your submission.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ORIGINAL TAX-STYLE CTA */}

      <section className="tax-cta">
        <div className="tax-cta-content">
          <span className="tax-section-label">
            LET&apos;S BUILD SOMETHING TOGETHER
          </span>

          <h2>
            Have a business idea?
            <br />
            Let&apos;s make it happen.
          </h2>

          <p>
            Tell us about your goals, challenges and requirements.
            We&apos;ll discuss how Digital Consultancies can support
            your next step.
          </p>

          <a
            href={whatsappLink(
              "Hello Digital Consultancies, I would like to discuss my business requirements."
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={19} />
            Start a Conversation
            <span>↗</span>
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
            href={whatsappLink(
              "Hello Digital Consultancies, I would like to enquire about your services."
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

      {/* FLOATING WHATSAPP BUTTON */}

      <a
        href={whatsappLink(
          "Hello Digital Consultancies, I visited your website and would like to know more about your services."
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Digital Consultancies on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <WhatsAppIcon size={29} />
      </a>
    </main>
  );
}
