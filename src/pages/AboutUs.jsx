import React from 'react';
import Header from '../components/Header';
import CustomFooter from '../components/CustomFooter';
import aiEngineeringImage from '../assets/pexels-thisisengineering-3861969.jpg';

const AboutUs = () => {
  return (
    <div className="flex flex-col text-white bg-eclipse-700 min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* About Us Section */}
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

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <div className="text-eclipse-400 mb-4 text-2xl inline-block relative animate-float-fast">
                About Us
                <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-eclipse-400/80 via-red-500/50 to-eclipse-400/80"></div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                Our Story
              </h1>
              <p className="max-w-3xl mx-auto text-xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                Learn about our journey, our mission, and the team behind Evo iNtoo's innovative AI solutions.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Left side - AI Image */}
              <div className="w-full md:w-1/2 relative group">
                <div className="relative rounded-lg overflow-hidden shadow-2xl border border-eclipse-400/30 transition-all duration-700 group-hover:scale-[1.02] group-hover:border-eclipse-400/60 animate-glow">
                  {/* Main image */}
                  <img
                    src={aiEngineeringImage}
                    alt="AI Engineering"
                    className="w-full h-auto object-cover"
                  />

                  {/* Grid overlay */}
                  <div className="absolute inset-0 grid-bg opacity-40"></div>

                  {/* Primary color overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-eclipse-400/20 via-transparent to-eclipse-900/40 pointer-events-none"></div>

                  {/* Secondary color accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-red-500/20 to-transparent pointer-events-none"></div>

                  {/* Glowing dot */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 rounded-full bg-eclipse-400 animate-pulse"></div>
                  </div>

                  {/* Secondary glowing dot */}
                  <div className="absolute bottom-1/4 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>

                {/* Floating elements - Primary color */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-eclipse-400/20 rounded-full blur-xl animate-float"></div>
                <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-eclipse-400/20 rounded-full blur-xl animate-float-reverse"></div>

                {/* Floating elements - Secondary color */}
                <div className="absolute top-1/2 -right-4 w-12 h-12 bg-red-500/15 rounded-full blur-xl animate-float-reverse" style={{ animationDelay: '1.5s' }}></div>
                <div className="absolute -bottom-4 right-1/4 w-10 h-10 bg-red-500/15 rounded-full blur-xl animate-float" style={{ animationDelay: '0.8s' }}></div>
              </div>

              {/* Right side - About Us content */}
              <div className="w-full md:w-1/2 relative">
                {/* Floating decorative elements */}
                <div className="absolute -top-10 -right-10 w-20 h-20 border border-eclipse-400/20 rounded-full animate-spin-slow opacity-30"></div>
                <div className="absolute -bottom-10 -left-10 w-16 h-16 border border-red-500/20 rounded-full animate-spin-slow opacity-30" style={{ animationDirection: 'reverse' }}></div>

                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white leading-tight animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                  We Make Your Business
                  <span className="relative inline-block">
                    Smarter
                    <div className="absolute bottom-2 left-0 right-0 h-3 bg-red-500/20 -z-10 transform -rotate-1"></div>
                  </span>
                  with
                  <span className="relative inline-block ml-2">
                    Artificial Intelligence
                    <div className="absolute bottom-2 left-0 right-0 h-3 bg-eclipse-400/20 -z-10 transform rotate-1"></div>
                  </span>
                </h2>

                <p className="text-xl text-white/90 mb-6 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                  In 2023, three friends united by vision and passion founded Evo iNtoo in the heart of a thriving tech hub.
                  Born from late-night ideas and boundless curiosity, we set out to blend human insight with the brilliance of AI.
                </p>
                
                <p className="text-xl text-white/90 mb-6 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                  Our journey began with a simple mission: revolutionize industries and empower people through intelligent innovation.
                  Driven by fearless thinking and relentless dedication, we transformed dreams into reality, one breakthrough at a time.
                </p>
                
                <p className="text-xl text-white/90 mb-10 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                  At Evo iNtoo, curiosity is celebrated, failure is a lesson, and every success is shared.
                  We build smart tools, automate businesses, and create platforms that make everyday life better.
                  Clients are inspired not just by our technology, but by our energy, empathy, and integrity.
                </p>

                <div className="flex flex-wrap gap-6 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
                  <button className="px-10 py-4 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-lg font-medium rounded hover:from-eclipse-500 hover:to-eclipse-600 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/20 duration-300 relative overflow-hidden group">
                    <span className="relative z-10">Contact Us</span>
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-eclipse-500 to-eclipse-600 transition-transform duration-500 transform translate-x-full group-hover:translate-x-0 opacity-0 group-hover:opacity-100"></div>
                  </button>

                  <div className="flex space-x-4">
                    {[
                      {
                        name: 'facebook',
                        color: 'bg-eclipse-400',
                        icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                      },
                      {
                        name: 'twitter',
                        color: 'bg-red-500',
                        icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                      },
                      {
                        name: 'instagram',
                        color: 'bg-eclipse-400',
                        icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                      },
                      {
                        name: 'linkedin',
                        color: 'bg-red-500',
                        icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                      }
                    ].map((social, index) => (
                      <div
                        key={social.name}
                        className={`w-12 h-12 rounded-full border border-eclipse-400 flex items-center justify-center text-eclipse-400 hover:${social.color} hover:text-white transition-all hover:scale-110 duration-300 cursor-pointer animate-float`}
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        {social.icon}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Our Values Section */}
            <div className="mt-32">
              <h2 className="text-4xl font-bold text-white mb-16 text-center">Our Values</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-eclipse-400/10 hover:border-eclipse-400/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-5xl mb-6 text-eclipse-400 group-hover:scale-110 transform transition-transform">🔍</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Innovation</h3>
                  <p className="text-white/80 text-lg">We constantly push boundaries and explore new possibilities in AI technology to deliver cutting-edge solutions.</p>
                </div>
                
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-red-500/10 hover:border-red-500/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-5xl mb-6 text-red-500 group-hover:scale-110 transform transition-transform">🤝</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Collaboration</h3>
                  <p className="text-white/80 text-lg">We believe in the power of teamwork and partnership, working closely with our clients to achieve shared goals.</p>
                </div>
                
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-eclipse-400/10 hover:border-eclipse-400/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-5xl mb-6 text-eclipse-400 group-hover:scale-110 transform transition-transform">🛡️</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Integrity</h3>
                  <p className="text-white/80 text-lg">We uphold the highest ethical standards in all our operations, ensuring transparency and trust in everything we do.</p>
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

export default AboutUs;
