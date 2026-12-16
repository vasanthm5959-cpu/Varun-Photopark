import { CmykDivider } from "@/components/CmykDivider";
import { ContactDetails } from "@/components/ContactDetails";
import { PageHeader } from "@/components/PageHeader";
import { QuoteChecklist } from "@/components/QuoteChecklist";
import { Section } from "@/components/Section";
import { contactPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(contactPage.seo, "/contact/");

export default function ContactPage() {
  const { header } = contactPage;
  return (
    <>
      <PageHeader label={header.label} title={header.title} accent={header.accent} subtitle={header.subtitle} />
      <CmykDivider />
      <Section tone="paper">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactDetails />
          </div>
          <div className="lg:col-span-5">
            <QuoteChecklist />
          </div>
        </div>
      </Section>
    </>
  );
}
