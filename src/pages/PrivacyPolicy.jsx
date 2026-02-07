import React from 'react';
import Header from '../components/Header';
import CustomFooter from '../components/CustomFooter';

const PrivacyPolicy = () => {
  return (
    <div className="flex flex-col text-white bg-eclipse-700 min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Privacy Policy Section */}
        <section className="py-24 px-8 md:px-16 lg:px-24 bg-eclipse-800 relative overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0 z-0 grid-bg opacity-20"></div>
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-eclipse-400/10 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-red-500/5 rounded-full blur-3xl animate-float-reverse"></div>

          {/* Decorative elements */}
          <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-eclipse-400/10 rounded-full animate-spin-slow opacity-20"></div>
          <div className="absolute bottom-1/3 left-1/5 w-24 h-24 border border-red-500/10 rounded-full animate-spin-slow opacity-20" style={{ animationDirection: 'reverse' }}></div>

          {/* Floating particles */}
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-eclipse-400/80 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <div className="text-eclipse-400 mb-4 text-2xl inline-block relative animate-float-fast">
                Legal Information
                <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-eclipse-400/80 via-red-500/50 to-eclipse-400/80"></div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                Privacy Policy
              </h1>
              <p className="max-w-3xl mx-auto text-xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                At Evo iNtoo, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
            </div>

            <div className="bg-eclipse-900/50 p-8 md:p-12 rounded-2xl border border-eclipse-400/20 shadow-xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <div className="space-y-10 text-lg">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Information We Collect</h2>
                  <p className="text-white/80 mb-4">
                    We may collect personal information that you voluntarily provide to us when you:
                  </p>
                  <ul className="list-disc pl-6 text-white/80 space-y-2">
                    <li>Register on our website</li>
                    <li>Express interest in obtaining information about us or our products and services</li>
                    <li>Participate in activities on our website</li>
                    <li>Contact us</li>
                  </ul>
                  <p className="text-white/80 mt-4">
                    The personal information we collect may include your name, email address, phone number, company name, and any other information you choose to provide.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">How We Use Your Information</h2>
                  <p className="text-white/80 mb-4">
                    We may use the information we collect for various purposes, including to:
                  </p>
                  <ul className="list-disc pl-6 text-white/80 space-y-2">
                    <li>Provide, operate, and maintain our website and services</li>
                    <li>Improve, personalize, and expand our website and services</li>
                    <li>Understand and analyze how you use our website and services</li>
                    <li>Develop new products, services, features, and functionality</li>
                    <li>Communicate with you, including for customer service, updates, and marketing purposes</li>
                    <li>Process transactions</li>
                    <li>Find and prevent fraud</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Disclosure of Your Information</h2>
                  <p className="text-white/80 mb-4">
                    We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
                  </p>
                  <ul className="list-disc pl-6 text-white/80 space-y-2">
                    <li><span className="font-semibold text-white">Business Transfers:</span> If we are involved in a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
                    <li><span className="font-semibold text-white">Third-Party Service Providers:</span> We may share your information with third-party vendors, service providers, contractors, or agents who perform services for us.</li>
                    <li><span className="font-semibold text-white">Legal Requirements:</span> We may disclose your information where required to do so by law or in response to valid requests by public authorities.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Security of Your Information</h2>
                  <p className="text-white/80">
                    We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Your Privacy Rights</h2>
                  <p className="text-white/80">
                    Depending on your location, you may have certain rights regarding your personal information, such as the right to request access to your personal information, correct or delete it, or request restrictions on its processing. To make such a request, please contact us using the contact information provided below.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Changes to This Privacy Policy</h2>
                  <p className="text-white/80">
                    We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
                  <p className="text-white/80">
                    If you have questions or concerns about this Privacy Policy, please contact us at:
                  </p>
                  <div className="mt-4 text-white">
                    <p>Email: evointoo@gmail.com</p>
                    <p>Phone: +91 9025-660802</p>
                    <p>Address: Salem, Tamil Nadu, India</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-eclipse-400/20">
                  <p className="text-white/60 text-center">
                    Last Updated: May 15, 2023
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <CustomFooter />
    </div>
  );
};

export default PrivacyPolicy;
