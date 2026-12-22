import Nav from "@/components/Nav";
import Link from "next/link";
import Footer from "@/components/Footer";
import { BRAND_NAME, CONTACT, PLANS } from "@/lib/site-content";

export const metadata = {
  title: "Terms of Service - Limitless",
  description: "The terms for using Limitless services, including our text messages.",
};

const website = PLANS.find((plan) => plan.id === "website")!;

export default function TermsPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div className="section-head">
              <span className="eyebrow">Legal</span>
              <h1>Terms of Service</h1>
              <p className="lead">Last updated: December 21, 2026</p>
            </div>

            <div className="legal-body">
              <p>
                These terms cover your use of the {BRAND_NAME} website and
                services. By using our site or signing up for a plan, you agree
                to them.
              </p>

              <h3>Our services</h3>
              <p>
                {BRAND_NAME} helps local trades get more Google reviews. After
                each job, we text your customers and ask for a review. Every
                customer gets asked. Higher plans add more, such as replies to
                your reviews and texts to past customers. We also build websites.
              </p>

              <h3>Plans and prices</h3>
              <ul>
                {PLANS.map((plan) => (
                  <li key={plan.id}>
                    {plan.name}: {plan.price}
                    {plan.cadence === "/mo" ? " per month" : " one-time"}
                  </li>
                ))}
              </ul>
              <p>
                Monthly plans are billed each month, in advance. The Website plan
                is a one-time payment of {website.price}. You can move to a
                higher plan at any time.
              </p>

              <h3>No contract</h3>
              <p>
                No contract. Monthly plans run month to month. You can cancel at
                any time by email or phone. Your plan stays on until the end of
                the month you paid for.
              </p>

              <h3>30-day money-back guarantee</h3>
              <p>
                30-day money-back guarantee. If you are not happy in your first
                30 days, tell us and we refund your monthly fee. The one-time
                Website fee is not covered.
              </p>

              <h3>Free website with Gold</h3>
              <p>
                The website is free once you have paid 3 months of Gold. If you
                cancel sooner, the site comes down or you pay {website.price}.
              </p>

              <h3>What you agree to</h3>
              <p>
                You only give us customers you are allowed to text. You tell us
                right away if a customer asks you to stop. You give us true
                information about your business. You do not use our services
                for anything unlawful, or to harm or mislead anyone.
              </p>
              <p>
                We never write fake reviews, and we never pay for reviews. Google
                decides which reviews it shows. We do not control your rating.
              </p>

              <h3 id="text-messages">Text messages</h3>
              <p>
                <strong>Program name:</strong> {BRAND_NAME} updates.
              </p>
              <p>
                <strong>What you get:</strong> If you check a text box on one of
                our forms, we text you. Audit and appointment texts tell you
                about your free audit and your calls with us. Message frequency
                varies. Tips and offers texts share tips and deals, up to 4
                msgs/month. You do not have to agree to texts to buy from us.
              </p>
              <p>
                <strong>Costs:</strong> Msg and data rates may apply.
              </p>
              <p>
                <strong>To stop:</strong> Reply STOP at any time. We send one
                text to confirm, and then we stop.
              </p>
              <p>
                <strong>For help:</strong> Reply HELP, email{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, or call{" "}
                <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
              </p>
              <p>
                Carriers are not liable for delayed or undelivered messages.
              </p>
              <p>
                <strong>Full text terms:</strong> See our{" "}
                <Link href="/sms-terms">Text Message Terms</Link>.
              </p>
              <p>
                <strong>Your privacy:</strong> See our{" "}
                <Link href="/privacy">Privacy Policy</Link>. Mobile numbers and
                text opt-in data are never shared with or sold to anyone for
                marketing.
              </p>

              <h3>Disclaimers</h3>
              <p>
                Our services are provided &quot;as is.&quot; We work hard to keep
                them working well. We do not promise a set number of reviews, a
                set ranking on Google, or that the services will never have
                errors or downtime. See our{" "}
                <Link href="/results-disclaimer">Results Disclaimer</Link>.
              </p>

              <h3>Limit of liability</h3>
              <p>
                As far as the law allows, {BRAND_NAME} is not liable for
                indirect, incidental, or consequential damages. Our total
                liability for any claim is limited to what you paid us in the 3
                months before the claim.
              </p>

              <h3>Changes</h3>
              <p>
                We may update these terms. We will change the date at the top
                when we do. If you keep using our services after a change, you
                accept the new terms.
              </p>

              <h3>Contact</h3>
              <p>
                Questions? Email{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
                <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
              </p>
              <p>
                Mail: {BRAND_NAME}, {CONTACT.address}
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
