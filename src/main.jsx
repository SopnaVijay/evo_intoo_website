import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import AboutUs from './pages/AboutUs.jsx'
import ContactUs from './pages/ContactUs.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsCondition from './pages/TermsCondition.jsx'
import Career from './pages/Career.jsx'
import FireAi from './pages/FireAi.jsx'
import InterviewerAi from './pages/InterviewerAi.jsx'
import CaughtUpAi from './pages/CaughtUpAi.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-condition" element={<TermsCondition />} />
        <Route path="/career" element={<Career />} />
        <Route path="/products/fire-ai" element={<FireAi />} />
        <Route path="/products/interviewer-ai" element={<InterviewerAi />} />
        <Route path="/products/caughtup-ai" element={<CaughtUpAi />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
