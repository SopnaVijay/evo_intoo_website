import React from 'react';
import Header from '../components/Header';
import CustomFooter from '../components/CustomFooter';
import { Link } from 'react-router-dom';

const CaughtUpAi = () => {
  return (
    <div className="flex flex-col text-white bg-eclipse-700 min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Product Detail Section */}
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
            {/* Back to Products Link */}
            <div className="mb-12">
              <Link to="/#products" className="inline-flex items-center text-eclipse-400 hover:text-white transition-colors duration-300 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Products
              </Link>
            </div>

            <div className="text-center mb-16">
              <div className="text-eclipse-400 mb-4 text-2xl inline-block relative animate-float-fast">
                <span className="bg-eclipse-900/50 px-4 py-1 rounded-full">AI-Enhanced Creativity</span>
                <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-eclipse-400/80 via-red-500/50 to-eclipse-400/80"></div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                CaughtUp.ai
              </h1>
              <p className="max-w-3xl mx-auto text-xl md:text-2xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                An intelligent content summarization tool that uses natural language processing to analyze meetings, articles, and documents, providing concise summaries and key insights to help users stay informed without information overload.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Product Image */}
              <div className="w-full relative group animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-eclipse-400/30 transition-all duration-700 group-hover:scale-[1.02] group-hover:border-eclipse-400/60">
                  {/* Main image */}
                  <div className="aspect-video bg-gradient-to-br from-[#8686AC]/20 via-eclipse-900/80 to-eclipse-900 flex items-center justify-center">
                    <div className="text-9xl">📝</div>
                  </div>

                  {/* Grid overlay */}
                  <div className="absolute inset-0 grid-bg opacity-40"></div>

                  {/* Primary color overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-eclipse-400/20 via-transparent to-eclipse-900/40 pointer-events-none"></div>

                  {/* Glowing dot */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 rounded-full bg-[#8686AC] animate-pulse"></div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#8686AC]/20 rounded-full blur-xl animate-float"></div>
                <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-eclipse-400/20 rounded-full blur-xl animate-float-reverse"></div>
              </div>

              {/* Right side - Product Details */}
              <div className="w-full animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
                <div className="bg-eclipse-900/50 p-8 rounded-2xl border border-eclipse-400/20 shadow-xl h-full">
                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                    <span className="text-[#8686AC] mr-3">🔍</span> Project Scope
                  </h2>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Automatic meeting transcription and summarization</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Document analysis and key point extraction</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">News article summarization and topic clustering</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Customizable summary length and focus areas</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Multi-language support for global content</div>
                    </li>
                  </ul>

                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                    <span className="text-[#8686AC] mr-3">🎯</span> AI Accuracy
                  </h2>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Key point extraction accuracy: 94%</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Summarization quality rating: 4.8/5</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Multi-language support: 42 languages</div>
                    </li>
                  </ul>

                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                    <span className="text-[#8686AC] mr-3">🧠</span> Tech Stack
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Python, NLTK, spaCy, Transformers</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">React for web interface, Flutter for mobile</div>
                    </li>
                    <li className="flex items-start">
                      <div className="text-[#8686AC] mr-3 mt-1">•</div>
                      <div className="text-white/90 text-lg">Google Cloud for speech-to-text processing</div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
              <h2 className="text-3xl font-bold text-white mb-6">Stay on top of information overload</h2>
              <p className="max-w-3xl mx-auto text-xl text-white/80 mb-8">
                Contact us today to learn how CaughtUp.ai can help you and your team efficiently process and extract value from large volumes of content.
              </p>
              <a 
                href="https://caughtup.ai" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-10 py-5 bg-gradient-to-r from-[#8686AC] to-[#505081] text-white text-xl font-medium rounded-lg hover:from-[#505081] hover:to-[#272757] transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#8686AC]/30 inline-flex items-center"
              >
                Visit CaughtUp.ai
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <CustomFooter />
    </div>
  );
};

export default CaughtUpAi;
