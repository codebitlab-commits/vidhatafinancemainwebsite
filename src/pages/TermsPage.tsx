import LegalPage from '../components/ui/LegalPage';
import { SITE_CONFIG } from '../config/site';

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      crumb="Terms and Conditions"
      seoPath="/terms-and-conditions"
      seoTitle="Terms and Conditions | Vidhata Finance"
      seoDescription="Terms and conditions governing the use of the Vidhata Finance website and loan assistance services."
      intro="These terms govern your use of this website and the services provided by Vidhata Finance. By using this website or submitting an enquiry, you agree to these terms."
      sections={[
        {
          heading: '1. Nature of Services',
          body: [
            'Vidhata Finance operates as a loan facilitation and consultancy service (Direct Selling Agent). We assist customers in understanding loan products, preparing documentation and connecting with banks and Non-Banking Financial Companies (NBFCs).',
            'We are not a lender, bank or NBFC. We do not sanction loans, decide interest rates, or guarantee approval of any application.',
          ],
        },
        {
          heading: '2. No Guarantee of Approval',
          body: [
            'All loan applications are subject to the sole discretion, eligibility criteria and current terms of the respective lending institution. Vidhata Finance makes no representation or warranty regarding sanction, amount, rate or timeline of any loan.',
          ],
        },
        {
          heading: '3. Accuracy of Information',
          body: [
            'Content on this website is for general information only and does not constitute financial, legal or tax advice. You should verify all details — including interest rates, fees and eligibility — directly with the respective lender before acting.',
            'Interest rates, processing fees and eligibility conditions are subject to the respective lender’s current terms and may change without notice.',
          ],
        },
        {
          heading: '4. Enquiry Submissions',
          body: [
            'When you submit an enquiry, you confirm that the information provided is accurate to the best of your knowledge and that you consent to being contacted by Vidhata Finance and relevant lending institutions regarding your requirement.',
          ],
        },
        {
          heading: '5. Limitation of Liability',
          body: [
            'To the maximum extent permitted by law, Vidhata Finance shall not be liable for any loss or damage arising from decisions taken based on information on this website or from the outcomes of loan applications submitted to lending institutions.',
          ],
        },
        {
          heading: '6. Intellectual Property',
          body: [
            `All content, branding and material on this website belong to ${SITE_CONFIG.legalName} and may not be reproduced without written permission.`,
          ],
        },
        {
          heading: '7. Governing Law',
          body: ['These terms are governed by the laws of India, and disputes shall be subject to the jurisdiction of the courts at the location of our registered office.'],
        },
      ]}
    />
  );
}
