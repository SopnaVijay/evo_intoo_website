import React from 'react';
import Header from '../components/Header';
import CustomFooter from '../components/CustomFooter';

const TermsCondition = () => {
  return (
    <div className="flex flex-col text-white bg-eclipse-700 min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Terms & Conditions Section */}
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
                Terms & Conditions
              </h1>
              <p className="max-w-3xl mx-auto text-xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                Please read these Terms and Conditions carefully before using our website or services. By accessing or using our website, you agree to be bound by these Terms.
              </p>
            </div>

            <div className="bg-eclipse-900/50 p-8 md:p-12 rounded-2xl border border-eclipse-400/20 shadow-xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <div className="space-y-10 text-lg">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">1. Agreement to Terms</h2>
                  <p className="text-white/80">
                    By accessing our website at evointoo.com, you are agreeing to be bound by these Terms and Conditions, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">2. Use License</h2>
                  <p className="text-white/80 mb-4">
                    Permission is granted to temporarily download one copy of the materials on Evo iNtoo's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="list-disc pl-6 text-white/80 space-y-2">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to decompile or reverse engineer any software contained on Evo iNtoo's website</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                  </ul>
                  <p className="text-white/80 mt-4">
                    This license shall automatically terminate if you violate any of these restrictions and may be terminated by Evo iNtoo at any time.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">3. Disclaimer</h2>
                  <p className="text-white/80">
                    The materials on Evo iNtoo's website are provided on an 'as is' basis. Evo iNtoo makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                  <p className="text-white/80 mt-4">
                    Further, Evo iNtoo does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">4. Limitations</h2>
                  <p className="text-white/80">
                    In no event shall Evo iNtoo or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Evo iNtoo's website, even if Evo iNtoo or a Evo iNtoo authorized representative has been notified orally or in writing of the possibility of such damage.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">5. Accuracy of Materials</h2>
                  <p className="text-white/80">
                    The materials appearing on Evo iNtoo's website could include technical, typographical, or photographic errors. Evo iNtoo does not warrant that any of the materials on its website are accurate, complete, or current. Evo iNtoo may make changes to the materials contained on its website at any time without notice. However, Evo iNtoo does not make any commitment to update the materials.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">6. Links</h2>
                  <p className="text-white/80">
                    Evo iNtoo has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Evo iNtoo of the site. Use of any such linked website is at the user's own risk.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">7. Modifications</h2>
                  <p className="text-white/80">
                    Evo iNtoo may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">8. Governing Law</h2>
                  <p className="text-white/80">
                    These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-4">9. Contact Us</h2>
                  <p className="text-white/80">
                    If you have any questions about these Terms and Conditions, please contact us at:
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

export default TermsCondition;
