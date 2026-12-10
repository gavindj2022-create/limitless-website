import Nav from "@/components/Nav";
import Link from "next/link";
import Footer from "@/components/Footer";
import { BRAND_NAME, CONTACT } from "@/lib/site-content";

export const metadata = {
  title: "Privacy Policy - Limitless",
  description:
    "How Limitless collects, uses, and protects your information, including the text messages we send.",
};

const SECTIONS = [
  ["who-we-are", "1. Who we are"],
  ["information-we-collect", "2. Information we collect"],
  ["text-messages", "3. Text messages"],
  ["client-customers", "4. Texts and calls for businesses we work with"],
  ["how-we-use", "5. How we use information"],
  ["sharing", "6. How we share information"],
  ["service-providers", "7. Service providers we use"],
  ["cookies", "8. Cookies and site stats"],
  ["retention", "9. How long we keep information"],
  ["security", "10. Security"],
  ["your-rights", "11. Your choices and rights"],
  ["children", "12. Children's privacy"],
  ["changes", "13. Changes to this policy"],
  ["contact", "14. Contact us"],
];

export default function PrivacyPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div className="section-head">
              <span className="eyebrow">Legal</span>
              <h1>Privacy Policy</h1>
              <p className="lead">Last updated: December 10, 2026</p>
            </div>

            <div className="legal-body">
              <nav className="legal-toc" aria-label="On this page">
                <p className="legal-toc-title">On this page</p>
                <ul>
                  {SECTIONS.map(([id, label]) => (
                    <li key={id}>
                      <a href={`#${id}`}>{label}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <h3 id="who-we-are">1. Who we are</h3>
              <p>
                {BRAND_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
                helps local trades get more Google reviews. We text a
                business&apos;s customers after each job and ask for a review. We
                also build websites. Our mailing address is {CONTACT.address}.
              </p>
              <p>
                This policy explains what we collect when you visit this site,
                fill out a form, text or call us, or become a client. It also
                explains how we handle mobile numbers and text messages.
              </p>

              <h3 id="information-we-collect">2. Information we collect</h3>
              <p>
                <strong>Information you give us.</strong> When you fill out a
                form, book a call, or ask a question in the chat box, we collect
                what you enter. This is usually your name, business name, email,
                mobile number, and anything you write in a message box.
              </p>
              <p>
                <strong>Your text choices.</strong> Our forms have two text
                boxes. Both start unchecked. We save which boxes you checked, the
                time, the page you were on, and your IP address. That is our
                record of your choice.
              </p>
              <p>
                <strong>Chat box questions.</strong> We keep the questions people
                type in the chat box so we can answer them better. We do not ask
                for your name or email there.
              </p>
              <p>
                <strong>Information collected on its own.</strong> Our website
                host logs basic technical details such as IP address, browser
                type, pages visited, and the time. We use this to keep the site
                running and safe.
              </p>

              <h3 id="text-messages">3. Text messages</h3>
              <p>
                We only text you if you check a box on one of our forms, or if
                you text us first. You do not have to agree to texts to get your
                free audit or to buy from us.
              </p>
              <p>
                <strong>Audit and appointment texts.</strong> If you check this
                box, we text you about your audit and appointments. Message
                frequency varies.
              </p>
              <p>
                <strong>Tips and offers.</strong> If you check this box, we send
                tips and offers by text. Up to 4 msgs/month.
              </p>
              <p>
                Msg and data rates may apply. Reply STOP to stop getting texts at
                any time. Reply HELP for help, or contact us using section 14.
                After you reply STOP, we send one last text to confirm, and then
                we stop.
              </p>
              <p>
                <strong>
                  Mobile numbers and text opt-in data are never shared with or
                  sold to third parties or affiliates for marketing or
                  promotional purposes.
                </strong>{" "}
                This comes before anything else in this policy. Section 6 does
                not cover your mobile number or your text opt-in data for any
                marketing use. Our texting provider uses them only to send the
                texts you asked for.
              </p>

              <h3 id="client-customers">
                4. Texts and calls for businesses we work with
              </h3>
              <p>
                When a business hires us, we text that business&apos;s customers
                after a job. The text asks for a Google review. Every customer
                gets asked. The text says which business it is from.
              </p>
              <p>
                The business gives us its customers&apos; names and numbers. The
                business must have their permission to text them. Customers can
                reply STOP at any time, and we stop texting them for that
                business.
              </p>
              <p>
                We use those numbers only to send that business&apos;s messages.
                We never sell them, and we never use them for our own marketing.
                That customer information belongs to the business, not to us.
                The business can ask us to send it back or delete it at any time.
              </p>
              <p>
                <strong>Phone calls answered by Bella.</strong> On our Gold plan,
                Bella answers a business&apos;s phone when no one can pick up.
                She is a computer voice, not a person, and she says so. She takes
                the caller&apos;s name, number and what they need, then sends it
                to the business.
              </p>
              <p>
                Calls Bella answers may be recorded and turned into text. We tell
                callers this at the start of the call. Recordings, call notes and
                caller details are kept in the same customer database we use for
                texts. Only the business and our team can see them. We never sell
                them or use them for our own marketing. A caller can ask the
                business, or us using section 14, to delete their recording.
              </p>

              <h3 id="how-we-use">5. How we use information</h3>
              <p>
                We use information to answer you, run your free audit, book
                calls, deliver our service, send the texts and emails you asked
                for, send bills, keep the site safe, and follow the law.
              </p>
              <p>
                We only send you marketing email if you asked for it or asked
                about our services. Every one of those emails has a way to opt
                out.
              </p>

              <h3 id="sharing">6. How we share information</h3>
              <p>
                We share information with the service providers in section 7,
                and only what they need to do their job for us. We may also share
                information when the law requires it, or to protect our rights,
                safety, or property. If our business is ever sold or merged,
                information may move as part of that sale. We will say so here
                first.
              </p>
              <p>
                We do not sell your personal information to anyone. Section 3
                covers mobile numbers and text opt-in data.
              </p>

              <h3 id="service-providers">7. Service providers we use</h3>
              <p>These companies may handle information for us:</p>
              <p>
                <strong>Our website host</strong>: runs this site, keeps request
                logs, and counts visits.
                <br />
                <strong>Our email provider</strong>: sends form alerts to us and
                replies to you.
                <br />
                <strong>Our customer database, texting and phone provider</strong>:
                stores contact details and your text choices, sends and receives
                our texts, and answers and records calls for Gold plan clients.
                <br />
                <strong>Our spreadsheet provider</strong>: holds a private list
                of form requests and chat box questions.
                <br />
                <strong>Our calendar and video call provider</strong>: books and
                runs calls with you.
              </p>
              <p>
                We may change providers over time. If the change matters, we
                will update this page.
              </p>

              <h3 id="cookies">8. Cookies and site stats</h3>
              <p>
                We do not set our own cookies. Our website host counts visits
                without building an ad profile of you. If we ever add ad or
                tracking tools, they only load after you say yes. We do not sell
                browsing data.
              </p>

              <h3 id="retention">9. How long we keep information</h3>
              <p>
                We keep form requests and contact details until you ask us to
                delete them. We keep records of your text choices for as long as
                the law requires. Chat box questions are kept without names or
                emails. You can ask us to delete your information sooner at any
                time.
              </p>

              <h3 id="security">10. Security</h3>
              <p>
                We use secure connections, access controls, and trusted
                providers to protect information. No system is perfectly safe.
                If a breach affects your information, we will tell you and the
                right authorities, as the law requires.
              </p>

              <h3 id="your-rights">11. Your choices and rights</h3>
              <p>
                You can ask for a copy of the information we hold about you. You
                can ask us to fix it, delete it, or stop using it for something.
                You can opt out of marketing email at any time, and reply STOP to
                any text. Contact us using section 14 and we will respond within
                a fair time, and within any deadline the law sets.
              </p>
              <p>
                Depending on where you live, you may have more rights under laws
                such as the CCPA or GDPR. We honor those requests wherever you
                are.
              </p>

              <h3 id="children">12. Children&apos;s privacy</h3>
              <p>
                Our services are for businesses. They are not meant for children
                under 13. We do not knowingly collect their information. If you
                think a child has given us information, contact us and we will
                delete it.
              </p>

              <h3 id="changes">13. Changes to this policy</h3>
              <p>
                We will update this page when our practices change, and we will
                change the &quot;last updated&quot; date at the top. If a change
                is big, we will make that clear.
              </p>

              <h3 id="contact">14. Contact us</h3>
              <p>
                Questions about this policy, or a request about your information?
                Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or
                call <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>.
              </p>
              <p>
                Mail: {BRAND_NAME}, {CONTACT.address}
              </p>
              <p>
                This page explains our practices in plain words. It is not legal
                advice.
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
