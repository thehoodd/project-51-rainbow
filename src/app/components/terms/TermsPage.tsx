import React from "react";
import LegalDocumentPage, {
  LegalInlineLink,
  LegalPlaceholder,
  type LegalSection,
} from "../legal/LegalDocumentPage";

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: (
      <p>
        By accessing or using the 51 Rainbow website operated by{" "}
        <LegalPlaceholder token="LEGAL COMPANY NAME" /> (
        <LegalPlaceholder token="REGISTERED ADDRESS" />
        ), you agree to be bound by these Terms and Conditions. If you do not agree,
        please discontinue using the site.
      </p>
    ),
  },
  {
    id: "website-purpose",
    title: "Website Purpose",
    content: (
      <p>
        This website is an informational and enquiry platform showcasing 51 Rainbow
        ice creams, desserts, brand heritage, merchandise catalog, outlet locations,
        and business or career enquiry channels. No online payment processing or
        automated user account system operates directly through this site.
      </p>
    ),
  },
  {
    id: "products",
    title: "Products, Availability & Allergens",
    content: (
      <>
        <p>
          Product photos and visuals shown on the website are for illustrative
          purposes. Actual presentation, flavour range, stock availability, prices,
          pack sizes, and parlour timings may vary across outlets and seasons.
        </p>
        <p>
          Always confirm ingredients, dairy content, nuts, gluten, and specific
          allergens directly with the outlet staff before ordering or consuming any
          product.
        </p>
      </>
    ),
  },
  {
    id: "store-locator",
    title: "Store Locator & Directions",
    content: (
      <p>
        Outlet addresses, coordinates, map pins, and phone numbers listed on our{" "}
        <LegalInlineLink href="/storelocator">Store Locator</LegalInlineLink> are
        provided for convenience and may change over time. Please verify store hours
        or availability with the outlet directly before travelling.
      </p>
    ),
  },
  {
    id: "franchise-investor",
    title: "Franchise & Investor Enquiries",
    content: (
      <p>
        Submitting an enquiry on the{" "}
        <LegalInlineLink href="/investors">Investors</LegalInlineLink> page or
        initiating a chat from the{" "}
        <LegalInlineLink href="/franchise">Franchise</LegalInlineLink> page is only an
        expression of interest. It does not constitute a binding offer, franchise
        approval, partnership agreement, exclusivity commitment, or guarantee of
        revenue or returns.
      </p>
    ),
  },
  {
    id: "careers",
    title: "Career Applications",
    content: (
      <p>
        Submitting your details through the{" "}
        <LegalInlineLink href="/career">Career</LegalInlineLink> page opens WhatsApp so
        you can share your application and CV directly with our team. Applying does
        not guarantee an interview or employment.{" "}
        <strong>
          51 Rainbow never charges any fee, deposit, or payment to apply for a job.
        </strong>
      </p>
    ),
  },
  {
    id: "merchandise",
    title: "Merchandise Requests",
    content: (
      <p>
        Adding items to your cart on{" "}
        <LegalInlineLink href="/merchandise">Merchandise</LegalInlineLink> and sending
        your basket from{" "}
        <LegalInlineLink href="/merchandise/checkout">Checkout</LegalInlineLink> via
        WhatsApp creates an order request, not a completed purchase. An order is
        confirmed only after our team expressly confirms it with you. Final pricing,
        gift-card values, payment steps, delivery availability, and refund terms are
        communicated before confirmation.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <p>
        The 51 Rainbow name, logos, packaging designs, product names, photography,
        illustrations, graphics, and site copy are the property of{" "}
        <LegalPlaceholder token="LEGAL COMPANY NAME" /> or its licensors. You may not
        copy, reproduce, modify, or use them commercially without prior written
        permission.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    content: (
      <ul>
        <li>
          Do not submit false, misleading, or impersonating details through any form
          or communication link.
        </li>
        <li>
          Do not scrape, harvest contact/outlet data programmatically, bypass site
          protections, or interfere with website availability or security.
        </li>
        <li>Do not use the website for any unlawful or harmful purpose.</li>
      </ul>
    ),
  },
  {
    id: "disclaimers",
    title: "External Links, Disclaimers & Liability",
    content: (
      <>
        <p>
          Links to third-party platforms such as WhatsApp, Google Maps, and Instagram
          are provided for your convenience; we do not control their content or uptime.
        </p>
        <p>
          To the maximum extent permitted by applicable law, this website is provided on
          an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without
          warranties of uninterrupted operation, and 51 Rainbow shall not be liable for
          indirect, incidental, or consequential damages arising from website use.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    content: (
      <p>
        These Terms and Conditions are governed by the laws of India. Subject to any
        non-waivable consumer protection rights available under applicable law, courts
        at <strong>Surat, Gujarat</strong> shall have jurisdiction over disputes
        arising from these terms.
      </p>
    ),
  },
  {
    id: "changes-contact",
    title: "Changes & Contact",
    content: (
      <>
        <p>
          We may revise these Terms and Conditions periodically, effective from the{" "}
          <LegalPlaceholder token="EFFECTIVE DATE" /> listed above. Continued use of the
          site after updates means you accept the revised terms.
        </p>
        <p>
          <strong>Contact Details:</strong>{" "}
          <LegalPlaceholder token="LEGAL COMPANY NAME" />,{" "}
          <LegalPlaceholder token="REGISTERED ADDRESS" /> · Email:{" "}
          <LegalPlaceholder token="PRIVACY EMAIL" /> · Phone:{" "}
          <LegalPlaceholder token="PHONE" />
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal"
      title="Terms and Conditions"
      lead="The terms governing use of the 51 Rainbow Ice Cream website, store locator, merchandise requests, and enquiry channels."
      sections={TERMS_SECTIONS}
      crossLinkLabel="Read Privacy Policy"
      crossLinkHref="/privacy-policy"
    />
  );
}
