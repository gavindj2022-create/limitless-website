import Nav from "@/components/Nav";
import Link from "next/link";
import Footer from "@/components/Footer";
import { BRAND_NAME, CONTACT } from "@/lib/site-content";

export const metadata = {
  title: "Data Protection - Limitless",
  description:
    "What Limitless collects from the free audit form, where it is kept, who can see it, and how to delete it.",
  alternates: { canonical: "/data-protection" },
};

export default function DataProtectionPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div className="section-head">
              <span className="eyebrow">Legal</span>
              <h1>Data Protection</h1>
              <p className="lead">Last updated: December 21, 2026</p>
            </div>

            <div className="legal-body">
              <p>
                This page is the short version of how {BRAND_NAME} protects your
                information. The full version is our{" "}
                <Link href="/privacy">Privacy Policy</Link>.
              </p>

              <h3 id="what-we-collect">What we collect</h3>
              <p>When you ask for a free audit or book a call, we collect:</p>
              <ul>
                <li>Your business name, website, and the town you serve.</li>
                <li>
                  Your answers about reviews: how many you have, your star
                  rating, and how you ask for and reply to reviews.
                </li>
                <li>Your name, email, and mobile number.</li>
                <li>The time you booked and any notes you add.</li>
                <li>Which terms and text boxes you agreed to, and when.</li>
              </ul>

              <h3 id="why">Why we collect it</h3>
              <ul>
                <li>To build your free audit.</li>
                <li>To book, confirm, and remind you about your call.</li>
                <li>To answer your questions.</li>
              </ul>
              <p>We do not sell your information. Ever.</p>

              <h3 id="where">Where it is kept</h3>
              <p>
                Your information is kept with our customer database provider, our
                email provider, and our calendar and video call provider. They
                only use it to run our service.
              </p>

              <h3 id="who">Who can see it</h3>
              <p>
                Only Gavin Johnson and the people who help run {BRAND_NAME}. We
                never share your mobile number or text choices with anyone for
                marketing.
              </p>

              <h3 id="how-long">How long we keep it</h3>
              <p>
                We keep it until you ask us to delete it. We keep records of your
                text choices for as long as the law requires.
              </p>

              <h3 id="safety">How we keep it safe</h3>
              <ul>
                <li>Secure, encrypted connections (https) on every page and form.</li>
                <li>Password-protected accounts with limited access.</li>
                <li>Trusted providers with their own security teams.</li>
              </ul>
              <p>
                No system is perfectly safe. If a breach affects your information,
                we will tell you, as the law requires.
              </p>

              <h3 id="your-rights">Your rights</h3>
              <p>
                You can ask to see your information, fix it, or delete it. You can
                stop our emails with the unsubscribe link in any email, and stop
                texts by replying STOP.
              </p>

              <h3 id="ask">How to ask</h3>
              <p>
                Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or
                call <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
                We reply within 30 days, or sooner if the law says so.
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
