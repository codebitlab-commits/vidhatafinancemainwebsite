import LegalPage from '../components/ui/LegalPage';
import { SITE_CONFIG } from '../config/site';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumb="Privacy Policy"
      seoPath="/privacy-policy"
      seoTitle="Privacy Policy | Vidhata Finance"
      seoDescription="Read how Vidhata Finance collects, uses and protects your personal information when you submit a loan enquiry."
      intro={`Vidhata Finance ("we", "our", "us") respects your privacy and is committed to protecting the personal information you share with us. This policy explains what we collect, how we use it and the choices you have.`}
      sections={[
        {
          heading: '1. Information We Collect',
          body: [
            'When you submit an enquiry through this website, we collect the details you provide: your full name, mobile number, email address, city, loan category of interest, required loan amount and any message you include.',
            'We do not collect sensitive personal data such as passwords, card details or government identifiers through this website.',
          ],
        },
        {
          heading: '2. How We Use Your Information',
          body: [
            'We use your information solely to respond to your enquiry, understand your requirement, and coordinate with relevant banks or NBFCs for the purpose of loan assistance.',
            'We may contact you by phone, WhatsApp or email regarding your enquiry. We do not sell or rent your personal information to third parties for marketing.',
          ],
        },
        {
          heading: '3. Sharing With Lending Partners',
          body: [
            'To assist with your requirement, your relevant details may be shared with banks and financial institutions in our partner network. Each institution processes your data under its own privacy policy and regulatory obligations.',
          ],
        },
        {
          heading: '4. Data Storage and Security',
          body: [
            'Enquiries submitted through this website are stored in a secure cloud database with access restricted to authorised personnel of Vidhata Finance. We apply reasonable technical and organisational measures to protect your data.',
          ],
        },
        {
          heading: '5. Your Choices',
          body: [
            `You may request access to, correction of, or deletion of your personal information by writing to ${SITE_CONFIG.contact.email}. You may also ask us to stop contacting you at any time.`,
          ],
        },
        {
          heading: '6. Updates to This Policy',
          body: ['We may update this policy from time to time. The latest version will always be available on this page.'],
        },
      ]}
    />
  );
}
