import Nav from "@/components/Nav";
import Link from "next/link";
import Footer from "@/components/Footer";
import { BRAND_NAME, CONTACT } from "@/lib/site-content";

export const metadata = {
  title: "Text Message Terms - Limitless",
  description:
    "How Limitless text messages work: what we send, how often, costs, and how to stop.",
  alternates: { canonical: "/sms-terms" },
};

export default function TextTermsPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div className="section-head">
              <span className="eyebrow">Legal</span>
              <h1>Text Message Terms</h1>
              <p className="lead">Last updated: December 21, 2026</p>
            </div>

            <div className="legal-body">
              <p>
                These terms cover text messages from {BRAND_NAME}. They are part
                of our <Link href="/terms">Terms of Service</Link>.
              </p>

              <h3 id="program">Program name</h3>
              <p>{BRAND_NAME} updates.</p>

              <h3 id="how-you-join">How you join</h3>
              <p>
                We only text you if you check a text box on one of our forms, or
                if you text us first. The boxes start unchecked. You do not have
                to agree to texts to get your free audit or to buy from us.
              </p>

              <h3 id="what-we-send">What we send</h3>
              <ul>
                <li>
                  <strong>Audit and appointment texts:</strong> about your free
                  audit and your calls with us. Message frequency varies.
                </li>
                <li>
                  <strong>Tips and offers texts:</strong> tips and deals. Up to 4
                  msgs/month.
                </li>
              </ul>

              <h3 id="costs">Costs</h3>
              <p>Msg and data rates may apply. We never charge you for our texts.</p>

              <h3 id="stop">How to stop</h3>
              <p>
                Reply STOP to any text at any time. We send one text to confirm,
                and then we stop. To join again, reply START.
              </p>

              <h3 id="help">How to get help</h3>
              <p>
                Reply HELP, email{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, or call{" "}
                <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
              </p>

              <h3 id="carriers">Carriers</h3>
              <p>
                Carriers are not liable for delayed or undelivered messages.
              </p>

              <h3 id="privacy">Your privacy</h3>
              <p>
                Mobile numbers and text opt-in data are never shared with or sold
                to third parties or affiliates for marketing or promotional
                purposes. See our <Link href="/privacy">Privacy Policy</Link>.
              </p>

              <h3 id="age">Age</h3>
              <p>You must be 18 or older to sign up for our texts.</p>

              <h3 id="changes">Changes</h3>
              <p>
                We may update these terms. We will change the date at the top
                when we do.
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
