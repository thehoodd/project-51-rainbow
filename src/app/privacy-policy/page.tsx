import type { Metadata } from "next";
import LegalDocumentPage, {
  LegalInlineLink,
  LegalPlaceholder,
  type LegalSection,
} from "@/app/components/legal/LegalDocumentPage";

export const metadata: Metadata = {
  title: "Privacy Policy | 51 RAINBOW Ice Cream",
  description:
    "How 51 Rainbow handles enquiries, WhatsApp order requests, browser storage, Google Maps, hosting data, and your privacy rights.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who We Are",
    content: (
      <p>
        The 51 Rainbow website is operated by{" "}
        <LegalPlaceholder token="LEGAL COMPANY NAME" />, located at{" "}
        <LegalPlaceholder token="REGISTERED ADDRESS" /> (&ldquo;51 Rainbow&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). This Privacy Policy
        explains what information is handled when you browse our website or contact us.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What Information We Collect",
    content: (
      <>
        <p>
          Our website does not host user accounts or store form submissions in an
          online database. When you use our forms or links, information is handled as
          follows:
        </p>
        <ul>
          <li>
            <strong>Enquiry &amp; application forms (Contact, Investors, Career):</strong>{" "}
            Details you type such as first and last name, phone number, email address,
            city/location or address, subject, and your message. These details are
            formatted in your browser to pre-fill a WhatsApp message to our team; on
            Career enquiries, any CV or resume is only shared if you choose to attach
            it inside WhatsApp before sending.
          </li>
          <li>
            <strong>Merchandise checkout requests:</strong> Your full name, phone
            number, delivery address, city, optional delivery note, and selected items,
            which are formatted to send your order request via WhatsApp.
          </li>
          <li>
            <strong>Direct contact:</strong> Messages, phone calls, or emails you send
            directly via WhatsApp,{" "}
            <LegalInlineLink href="/franchise">Franchise</LegalInlineLink> WhatsApp
            links,{" "}
            <LegalInlineLink href="mailto:info@51rainbowicecream.com">
              info@51rainbowicecream.com
            </LegalInlineLink>
            , or{" "}
            <LegalInlineLink href="tel:+919624800051">
              +91 96248 00051
            </LegalInlineLink>
            .
          </li>
          <li>
            <strong>Technical data:</strong> Basic connection logs such as IP address,
            browser type, device information, and requested pages processed
            automatically by our hosting and content delivery provider (Cloudflare) for
            delivery, security, and reliability.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "why-we-use",
    title: "Why We Use Your Information",
    content: (
      <ul>
        <li>To respond to customer questions, bulk or catering enquiries, and feedback.</li>
        <li>To review and follow up on franchise, investor, and career applications.</li>
        <li>To confirm and coordinate merchandise requests submitted via WhatsApp.</li>
        <li>To keep our website fast, available, and protected against abuse or attacks.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "Consent & Choice",
    content: (
      <p>
        We use the personal details you share strictly for the purpose you provided them.
        Because our forms open WhatsApp in your browser rather than auto-submitting to a
        server, nothing is sent until you tap &ldquo;Send&rdquo; in WhatsApp. You may
        withdraw your consent at any time by contacting{" "}
        <LegalPlaceholder token="PRIVACY EMAIL" /> (subject to applicable legal
        obligations).
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Sharing Your Information",
    content: (
      <>
        <p>
          We do <strong>not</strong> sell or rent your personal data. We share details
          only where reasonably necessary:
        </p>
        <ul>
          <li>
            With infrastructure or service providers who host and operate our website
            and official communication channels.
          </li>
          <li>
            With the relevant 51 Rainbow franchise outlet or regional team when your
            enquiry relates to a specific location or store visit.
          </li>
          <li>
            With regulatory or law enforcement authorities if required under applicable
            law or valid legal process.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-Party Services & International Processing",
    content: (
      <ul>
        <li>
          <strong>Google Maps:</strong> Interactive maps on our Home, Contact, and Store
          Locator pages load Google Maps map tiles, and &ldquo;Get directions&rdquo;
          links open Google Maps externally. Google processes requests under its own
          Privacy Policy.
        </li>
        <li>
          <strong>WhatsApp:</strong> Clicking a WhatsApp enquiry, checkout, or chat
          button opens WhatsApp. Any messages or attachments you send there are governed
          by WhatsApp&apos;s Privacy Policy.
        </li>
        <li>
          <strong>Hosting (Cloudflare):</strong> Our website runs on Cloudflare Workers,
          whose global network may route and process technical request metadata outside
          India in accordance with Cloudflare&apos;s privacy practices.
        </li>
        <li>
          <strong>Instagram:</strong> External links to our Instagram page leave this
          website and are subject to Instagram/Meta&apos;s policies.
        </li>
      </ul>
    ),
  },
  {
    id: "cookies-storage",
    title: "Cookies & Browser Storage",
    content: (
      <>
        <p>
          This website does <strong>not</strong> use advertising trackers, third-party
          analytics scripts, or marketing cookies.
        </p>
        <p>
          We use strictly functional browser storage (<code>localStorage</code>) on your
          device so features work smoothly without requiring a login:
        </p>
        <ul>
          <li>
            <code>51r-cart-v1</code> — remembers the merchandise items and quantities in
            your cart between visits. You can clear this anytime using &ldquo;Clear
            cart&rdquo; on the Checkout page.
          </li>
          <li>
            <code>51r-v2-favs</code> — remembers your saved &ldquo;My picks&rdquo; on
            the experimental catalog preview page, if visited.
          </li>
        </ul>
        <p>
          You can clear all stored site data at any time through your browser&apos;s
          Privacy / Site Data settings, or browse in private/incognito mode.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data Retention",
    content: (
      <p>
        Since website forms forward directly to WhatsApp rather than a website database,
        enquiries received on our official communication channels are retained for{" "}
        <LegalPlaceholder token="RETENTION PERIOD" /> or for as long as needed to handle
        your request and comply with applicable law, after which they are deleted or
        anonymised.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <p>
        We use HTTPS encryption and reasonable administrative and technical safeguards
        to help protect communications and site integrity. However, no online or
        messaging transmission can be guaranteed 100% secure.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your Rights & Grievance Redressal",
    content: (
      <>
        <p>
          Under applicable Indian data protection law, you have rights regarding your
          personal data, including access, correction, updating, erasure, withdrawal of
          consent, nomination, and grievance redressal.
        </p>
        <p>
          To exercise any right or raise a privacy concern, please contact our Grievance
          Officer / Contact: <LegalPlaceholder token="GRIEVANCE CONTACT NAME" /> at{" "}
          <LegalPlaceholder token="PRIVACY EMAIL" /> or{" "}
          <LegalPlaceholder token="PHONE" />.
        </p>
        <p>
          If your grievance is not resolved to your satisfaction, you have the right to
          approach the Data Protection Board of India in the manner provided by law.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children’s Privacy",
    content: (
      <p>
        Our website is intended for general audiences. Individuals under 18 years of
        age should submit enquiries, applications, or merchandise requests only with
        the involvement and consent of a parent or legal guardian.
      </p>
    ),
  },
  {
    id: "changes-contact",
    title: "Changes to This Policy & Contact",
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time to reflect site changes or
          legal updates. Any updated version takes effect from its{" "}
          <LegalPlaceholder token="EFFECTIVE DATE" /> shown at the top of this page.
        </p>
        <p>
          <strong>Privacy Contact:</strong>{" "}
          <LegalPlaceholder token="LEGAL COMPANY NAME" />,{" "}
          <LegalPlaceholder token="REGISTERED ADDRESS" /> · Email:{" "}
          <LegalPlaceholder token="PRIVACY EMAIL" /> · Phone:{" "}
          <LegalPlaceholder token="PHONE" />
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal"
      title="Privacy Policy"
      lead="Clear, honest details about how the 51 Rainbow website handles forms, WhatsApp links, browser storage, maps, and your rights."
      sections={PRIVACY_SECTIONS}
      crossLinkLabel="Read Terms & Conditions"
      crossLinkHref="/terms-and-conditions"
    />
  );
}
