import LegalPage from '../components/ui/LegalPage';
import { SITE_CONFIG } from '../config/site';

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      crumb="Disclaimer"
      seoPath="/disclaimer"
      seoTitle="Disclaimer | Vidhata Finance"
      seoDescription="Important disclaimer regarding the informational content and loan assistance services provided by Vidhata Finance."
      intro="The information provided on this website is for general informational purposes only. Please read this disclaimer carefully before using the website or acting on any information found here."
      sections={[
        {
          heading: '1. No Lender',
          body: [
            'Vidhata Finance is a Direct Selling Agent (DSA) and loan facilitation service. We are not a bank or NBFC and do not provide loans. All loans are sanctioned at the sole discretion of the respective lending institution.',
          ],
        },
        {
          heading: '2. No Guarantee of Approval or Rates',
          body: [
            'We do not guarantee approval, sanction amount, interest rate, fees or timeline for any loan. Interest rates, processing fees and eligibility conditions are subject to the respective lender’s current terms and may change without notice.',
            'EMI calculator results are indicative estimates generated using a standard reducing-balance formula. They are not offers, quotations or approvals.',
          ],
        },
        {
          heading: '3. Informational Content',
          body: [
            'Content on this website does not constitute financial, legal, tax or investment advice. Eligibility norms, documentation and processes vary by lender and case; please verify all details with the respective institution before making decisions.',
          ],
        },
        {
          heading: '4. Partner Logos and Testimonials',
          body: [
            'Banking partner entries shown on this website may be placeholders pending verification of official brand assets and agreements. Testimonials are illustrative placeholders until genuine customer reviews are collected and verified.',
          ],
        },
        {
          heading: '5. External Links',
          body: [
            'This website may contain links to external sites, including WhatsApp and social media. We are not responsible for the content or policies of third-party websites.',
          ],
        },
        {
          heading: '6. Contact',
          body: [`For clarifications regarding this disclaimer, please write to ${SITE_CONFIG.contact.email}.`],
        },
      ]}
    />
  );
}
