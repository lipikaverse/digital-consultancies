
"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const WHATSAPP_NUMBER = "919625878336";

export default function ClientReviewsPage() {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      alert("Please select a rating before submitting.");
      return;
    }

    const message = `Hello Digital Consultancies!

I would like to share my client review.

Name: ${name}
Company / Business: ${company || "Not provided"}
Rating: ${rating}/5 stars

My Experience:
${review}

Thank you!`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setReview("");
    setRating(0);
  };

  return (
    <>
      <SiteHeader />

      <main className="dc-reviews-page">

        {/* HERO */}
        <section className="dc-review-hero">
          <div className="dc-review-hero-content">
            <span className="dc-review-kicker">CLIENT REVIEWS</span>

            <h1>
              Real Experiences.
              <span>Real Impact.</span>
            </h1>

            <p>
              At Digital Consultancies, client trust inspires every
              solution we create. Share your experience and help
              other businesses grow with confidence.
            </p>

            <div className="dc-review-hero-actions">
              <a href="#write-review" className="dc-review-primary-btn">
                Share Your Experience <span>↗</span>
              </a>

              <a href="#client-voices" className="dc-review-secondary-btn">
                Explore Reviews ↓
              </a>
            </div>

            <div className="dc-review-trust-points">
              <span>♡ Honest Feedback</span>
              <span>✧ Verified Reviews</span>
              <span>✓ Better Together</span>
            </div>
          </div>

          <div className="dc-review-hero-visual">
            <div className="dc-review-hero-photo" />
            <div className="dc-review-photo-caption">
              Building better business relationships.
            </div>
          </div>
        </section>

        {/* CLIENT VOICES */}
        <section id="client-voices" className="dc-review-voices">
          <div className="dc-review-section-heading">
            <span className="dc-review-kicker">WHAT CLIENTS SAY</span>

            <h2>
              Words That <span>Inspire Us</span>
            </h2>

            <p>
              Every honest experience helps us create stronger partnerships.
            </p>
          </div>

          <div className="dc-review-empty-card">
            <div className="dc-empty-decoration dc-empty-left">✧</div>

            <div className="dc-empty-message-icon">❝</div>

            <h3>Your Story Belongs Here.</h3>

            <p>
              We&apos;re looking forward to sharing genuine client experiences.
              Be among the first to tell us about yours.
            </p>

            <a href="#write-review" className="dc-empty-link">
              Write the first review <span>↗</span>
            </a>

            <div className="dc-empty-decoration dc-empty-right">✧</div>
          </div>
        </section>

        {/* REVIEW FORM */}
        <section id="write-review" className="dc-review-form-section">
          <div className="dc-review-form-layout">

            <div className="dc-review-form-intro">
              <span className="dc-review-kicker">YOUR VOICE MATTERS</span>

              <h2>
                Share Your <span>Experience</span>
              </h2>

              <p>
                Your feedback helps us improve, innovate and deliver
                better solutions for businesses like yours.
              </p>

              <div className="dc-review-promise-list">
                <div className="dc-review-promise">
                  <span className="dc-promise-icon">✓</span>
                  <div>
                    <strong>Verified &amp; Approved</strong>
                    <p>Reviews are checked before being published.</p>
                  </div>
                </div>

                <div className="dc-review-promise">
                  <span className="dc-promise-icon">♡</span>
                  <div>
                    <strong>Honest &amp; Respectful</strong>
                    <p>We welcome genuine and constructive feedback.</p>
                  </div>
                </div>

                <div className="dc-review-promise">
                  <span className="dc-promise-icon">⌑</span>
                  <div>
                    <strong>Your Privacy Matters</strong>
                    <p>Your information will be handled responsibly.</p>
                  </div>
                </div>
              </div>

              <div className="dc-review-side-photo">
                <div className="dc-side-photo-overlay">
                  <span>OUR PROMISE</span>
                  <strong>
                    We listen. We improve. We grow together.
                  </strong>
                </div>
              </div>
            </div>

            <div className="dc-review-form-card">
              {submitted ? (
                <div className="dc-review-success">
                  <div className="dc-success-check">✓</div>

                  <span className="dc-review-kicker">THANK YOU</span>

                  <h3>Your feedback means a lot!</h3>

                  <p>
                    WhatsApp has been opened with your review details.
                    Please press Send in WhatsApp to share your review
                    with our team. Your review will be checked before
                    it is published.
                  </p>

                  <button
                    type="button"
                    className="dc-review-primary-btn"
                    onClick={resetForm}
                  >
                    Write Another Review
                  </button>
                </div>
              ) : (
                <>
                  <div className="dc-form-heading">
                    <span>LET&apos;S HEAR FROM YOU</span>
                    <h3>Write Your Review</h3>
                    <p>Fields marked with * are required.</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="dc-review-input-grid">
                      <div className="dc-review-field">
                        <label htmlFor="review-name">Your Name *</label>

                        <input
                          id="review-name"
                          type="text"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="dc-review-field">
                        <label htmlFor="review-company">
                          Company / Business Name
                        </label>

                        <input
                          id="review-company"
                          type="text"
                          placeholder="Your business name"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="dc-review-field dc-rating-field">
                      <label>Your Rating *</label>

                      <div className="dc-review-stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className={star <= rating ? "selected" : ""}
                            aria-label={`Rate ${star} out of 5`}
                            aria-pressed={rating === star}
                          >
                            ★
                          </button>
                        ))}

                        <span>
                          {rating ? `${rating} out of 5` : "Select a rating"}
                        </span>
                      </div>

                      <input
                        type="number"
                        value={rating || ""}
                        required
                        min="1"
                        max="5"
                        readOnly
                        aria-label="Selected rating"
                        className="dc-rating-validation"
                      />
                    </div>

                    <div className="dc-review-field">
                      <label htmlFor="review-message">
                        Your Experience *
                      </label>

                      <textarea
                        id="review-message"
                        rows={6}
                        maxLength={500}
                        minLength={10}
                        placeholder="Tell us about your experience with Digital Consultancies..."
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        required
                      />

                      <div className="dc-review-character-count">
                        <span>Minimum 10 characters</span>
                        <span>{review.length}/500</span>
                      </div>
                    </div>

                    <button type="submit" className="dc-review-submit">
                      <span>➤</span> Submit Review
                    </button>

                    <p className="dc-review-form-note">
                      🔒 Your review will be reviewed by our team before
                      it can be published.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* BOTTOM BANNER */}
        <section className="dc-review-bottom-banner">
          <div className="dc-banner-brand">DC</div>

          <div className="dc-banner-copy">
            <h2>Thank You for Being Part of Our Journey.</h2>
            <p>
              Your trust inspires us to create better experiences every day.
            </p>
          </div>

          <div className="dc-banner-action">
            <span>Let&apos;s grow together.</span>

            <Link href="/" className="dc-banner-home-btn">
              Back to Home ↗
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
