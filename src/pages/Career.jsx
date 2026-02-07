import React from 'react';
import Header from '../components/Header';
import CustomFooter from '../components/CustomFooter';

const Career = () => {
  return (
    <div className="flex flex-col text-white bg-eclipse-700 min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Career Section */}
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
                Join Our Team
                <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-eclipse-400/80 via-red-500/50 to-eclipse-400/80"></div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                Career Opportunities
              </h1>
              <p className="max-w-3xl mx-auto text-xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                Join our innovative team at Evo iNtoo and be part of the AI revolution. We're always looking for talented individuals who are passionate about technology and innovation.
              </p>
            </div>

            {/* No Current Openings Message */}
            <div className="bg-eclipse-900/50 p-12 rounded-2xl border border-eclipse-400/20 shadow-xl animate-fadeInUp text-center" style={{ animationDelay: '0.5s' }}>
              <div className="text-6xl mb-6">🔍</div>
              <h2 className="text-3xl font-bold text-white mb-6">No Current Job Openings</h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                We don't have any open positions at the moment, but we're always interested in connecting with talented professionals. Feel free to send your resume for future opportunities.
              </p>
              
              {/* Future Application */}
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-semibold text-white mb-4">Submit Your Resume for Future Opportunities</h3>
                <form className="space-y-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white text-lg mb-2">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white text-lg mb-2">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                        placeholder="Your Email"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="position" className="block text-white text-lg mb-2">Interested Position</label>
                    <input 
                      type="text" 
                      id="position" 
                      className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                      placeholder="Position you're interested in"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-white text-lg mb-2">Cover Letter</label>
                    <textarea 
                      id="message" 
                      rows="4" 
                      className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                      placeholder="Tell us about yourself and why you'd like to work with us"
                    ></textarea>
                  </div>
                  
                  <div>
                    <label htmlFor="resume" className="block text-white text-lg mb-2">Resume/CV</label>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-eclipse-400/30 rounded-lg cursor-pointer bg-eclipse-800 hover:bg-eclipse-800/70 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className="w-10 h-10 text-eclipse-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                          </svg>
                          <p className="mb-2 text-sm text-white/80"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-white/60">PDF, DOC, or DOCX (MAX. 5MB)</p>
                        </div>
                        <input id="resume" type="file" className="hidden" />
                      </label>
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="px-8 py-4 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-xl font-medium rounded-lg hover:from-eclipse-500 hover:to-eclipse-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/30 w-full"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
            
            {/* Why Join Us Section */}
            <div className="mt-24">
              <h2 className="text-3xl font-bold text-white mb-12 text-center">Why Join Evo iNtoo?</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-eclipse-400/10 hover:border-eclipse-400/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-4xl mb-4 text-eclipse-400 group-hover:scale-110 transform transition-transform">🚀</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Innovation First</h3>
                  <p className="text-white/80">Work on cutting-edge AI technologies that are transforming industries and making a real impact.</p>
                </div>
                
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-red-500/10 hover:border-red-500/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-4xl mb-4 text-red-500 group-hover:scale-110 transform transition-transform">🌱</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Growth & Learning</h3>
                  <p className="text-white/80">Continuous learning opportunities, mentorship, and professional development to help you grow.</p>
                </div>
                
                <div className="bg-eclipse-900/30 p-8 rounded-xl border border-eclipse-400/10 hover:border-eclipse-400/30 transition-colors group hover:-translate-y-2 transform duration-300">
                  <div className="text-4xl mb-4 text-eclipse-400 group-hover:scale-110 transform transition-transform">🤝</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Collaborative Culture</h3>
                  <p className="text-white/80">Join a diverse team of passionate professionals working together to solve complex challenges.</p>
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

export default Career;
