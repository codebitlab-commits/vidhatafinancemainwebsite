import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ScrollToTop from './components/layout/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoanProductsPage from './pages/LoanProductsPage';
import LoanDetailPage from './pages/LoanDetailPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';
import BankingPartnersPage from './pages/BankingPartnersPage';
import ContactPage from './pages/ContactPage';
import EMICalculatorPage from './pages/EMICalculatorPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import DisclaimerPage from './pages/DisclaimerPage';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/loan-products" element={<LoanProductsPage />} />
            <Route path="/loans/:slug" element={<LoanDetailPage />} />
            <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
            <Route path="/banking-partners" element={<BankingPartnersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/emi-calculator" element={<EMICalculatorPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </BrowserRouter>
  );
}

export default App;
