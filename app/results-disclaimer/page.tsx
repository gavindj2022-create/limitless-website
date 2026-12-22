import Nav from "@/components/Nav";
import Link from "next/link";
import Footer from "@/components/Footer";
import { BRAND_NAME, CONTACT } from "@/lib/site-content";

export const metadata = {
  title: "Results Disclaimer - Limitless",
  description:
    "Limitless does not promise results. What our examples, audits and numbers mean.",
  alternates: { canonical: "/results-disclaimer" },
};

export default function ResultsDisclaimerPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div className="section-head">
              <span className="eyebrow">Legal</span>
              <h1>Results Disclaimer</h1>
              <p className="lead">Last updated: December 21, 2026</p>
            </div>

            <div className="legal-body">
              <p>
                We want you to know what to expect. This page explains what our
                examples and numbers mean, and what they do not mean.
              </p>

              <h3 id="no-promise">We do not promise results</h3>
              <p>
                {BRAND_NAME} does not promise a set number of reviews, a set star
                rating, a set spot on Google, more calls, or more money. Your
                results depend on your business, your customers, your town, your
                work, and things we do not control.
              </p>

              <h3 id="examples">Examples are not typical</h3>
              <p>
                Any example, case study, or number on our site, in our emails, or
                on a call shows what happened for one business. It is not a
                promise of what will happen for you. Example audits are clearly
                labeled as examples.
              </p>

              <h3 id="audit">Your free audit</h3>
              <p>
                Your audit is our honest opinion, based on what you tell us and
                what we can see in public on Google. It is a starting point, not
                a guarantee. You are free to use it on your own, with no need to
                buy anything.
              </p>

              <h3 id="google">Google decides what it shows</h3>
              <p>
                Google controls which reviews it shows and how it ranks
                businesses. Google can change its rules at any time. We never
                write fake reviews, and we never pay for reviews.
              </p>

              <h3 id="testimonials">Testimonials</h3>
              <p>
                We only share real words from real clients, with their OK. We do
                not pay for testimonials.
              </p>

              <h3 id="advice">Not legal, tax or money advice</h3>
              <p>
                Nothing we share is legal, tax, or financial advice. Talk to a
                professional for that.
              </p>

              <h3 id="your-call">Your decisions are yours</h3>
              <p>
                You choose what to do with our advice. You are responsible for
                those choices. See our <Link href="/terms">Terms of Service</Link>{" "}
                for the full terms.
              </p>

              <h3 id="contact">Questions</h3>
              <p>
                Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or
                call <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
              </p>

              <p style={{ marginTop: 32 }}>
                <Link href="/">← Back to home</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
