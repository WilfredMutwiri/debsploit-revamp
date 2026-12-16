import PageHero from "@/components/site/PageHero";
import { company } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";

/*
 * Plain-language starting points. Have both documents reviewed by a legal professional
 * before relying on them, and update the "last updated" date whenever they change.
 */
const LAST_UPDATED = "16 December 2026";

const LegalLayout = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <>
    <PageHero breadcrumbs={[{ label: "Home", to: "/" }, { label: title }]} title={title} description={`Last updated: ${LAST_UPDATED}`} />
    <section className="section">
      <article className="container max-w-3xl space-y-8 text-[15px] leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:text-navy [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </article>
    </section>
  </>
);

const Contact = () => (
  <a href={`mailto:${company.privacyEmail}`} className="font-medium text-primary hover:underline">
    {company.privacyEmail}
  </a>
);

export const PrivacyPolicy = () => {
  usePageMeta("Privacy Policy");
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        {company.legalName} ("we", "us") respects your privacy and processes personal data in line with the Kenya Data
        Protection Act, 2019. This policy explains what we collect through this website and how we use it.
      </p>
      <div>
        <h2>Information we collect</h2>
        <ul>
          <li>Details you submit in our enquiry form: name, organization, phone number, email, town, the solution you need and your message.</li>
          <li>Messages you send us by phone, WhatsApp or email.</li>
          <li>Basic, aggregated website usage data (such as pages visited) collected through analytics cookies, if enabled.</li>
        </ul>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To respond to your enquiry, arrange demos or site surveys and prepare quotes.</li>
          <li>To provide and support services you have agreed to receive from us.</li>
          <li>To understand how the website is used so we can improve it.</li>
        </ul>
        <p className="mt-3">We do not sell your personal data, and we do not use it for unrelated marketing without your consent.</p>
      </div>
      <div>
        <h2>Sharing and storage</h2>
        <p>
          We only share data with service providers that help us operate (for example email, form-handling and hosting
          providers), and only as needed. We keep enquiry records only as long as necessary for the purpose they were
          collected for, or as required by law.
        </p>
      </div>
      <div>
        <h2>Client data in our software</h2>
        <p>
          Where we provide software or support to your business, the data you store in it belongs to you. We access it
          only to provide setup, support or backups, and we protect it with appropriate technical and organisational measures.
        </p>
      </div>
      <div>
        <h2>Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal data, or object to its processing. To
          make a request or raise a data-protection concern, contact <Contact />.
        </p>
      </div>
    </LegalLayout>
  );
};

export const TermsOfService = () => {
  usePageMeta("Terms of Service");
  return (
    <LegalLayout title="Terms of Service">
      <p>
        These terms govern your use of this website operated by {company.legalName}. By using the website you agree to
        them. Specific products and services are provided under a separate written quote or agreement, which takes
        precedence over these terms.
      </p>
      <div>
        <h2>Website content</h2>
        <p>
          We aim to keep information on this website accurate and current, but it is provided for general information
          only. Product features, requirements and availability are confirmed in writing in your quote or agreement.
          Screenshots and demonstrations use fictional sample data.
        </p>
      </div>
      <div>
        <h2>Quotes and services</h2>
        <ul>
          <li>Quotes are valid for the period stated on them.</li>
          <li>Work begins once a quote is approved and any agreed deposit is received.</li>
          <li>Installation timelines depend on site readiness and equipment availability, and will be agreed in advance.</li>
        </ul>
      </div>
      <div>
        <h2>Acceptable use</h2>
        <p>You agree not to misuse the website, including submitting false information, spam, or attempting to disrupt its operation.</p>
      </div>
      <div>
        <h2>Intellectual property</h2>
        <p>
          The website content, branding and our software remain the property of {company.legalName}, unless otherwise
          stated. Software is licensed, not sold, under the terms of your agreement.
        </p>
      </div>
      <div>
        <h2>Liability</h2>
        <p>
          To the extent permitted by law, we are not liable for indirect or consequential losses arising from the use of
          this website. Our liability for services is set out in the relevant agreement.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to <Contact />. These terms are governed by the laws of Kenya.
        </p>
      </div>
    </LegalLayout>
  );
};
