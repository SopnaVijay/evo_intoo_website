import { useState, useEffect } from 'react'
import aiEngineeringImage from './assets/pexels-thisisengineering-3861969.jpg'
import SplashScreen from './components/SplashScreen'
import Header from './components/Header'
import CustomFooter from './components/CustomFooter'

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // Scroll to top when entering the main site
    window.scrollTo(0, 0);
  };

  if (!isLoaded) {
    return <div className="min-h-screen bg-eclipse-900"></div>;
  }

  return (
    <div className="flex flex-col text-white bg-eclipse-700">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {!showSplash && <Header />}

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24 relative overflow-hidden pt-20">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 z-0 grid-bg"></div>

        {/* Primary color animated background elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-eclipse-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -top-20 right-1/3 w-80 h-80 bg-eclipse-400/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/2 left-1/5 w-72 h-72 bg-eclipse-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

        {/* Secondary color animated background elements */}
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-eclipse-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-32 left-1/4 w-72 h-72 bg-eclipse-900/15 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/3 right-1/5 w-64 h-64 bg-red-500/5 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '1.5s' }}></div>

        {/* Decorative elements */}
        <div className="absolute top-1/3 right-1/4 w-32 h-32 border border-eclipse-400/20 rounded-full animate-spin-slow opacity-30"></div>
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border border-eclipse-400/20 rounded-full animate-spin-slow opacity-30" style={{ animationDirection: 'reverse', animationDuration: '20s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-40 h-40 border border-eclipse-400/15 rounded-full animate-spin-slow opacity-20" style={{ animationDuration: '25s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-36 h-36 border border-red-500/15 rounded-full animate-spin-slow opacity-20" style={{ animationDirection: 'reverse', animationDuration: '22s' }}></div>

        {/* Primary color floating particles */}
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-1/3 right-1/5 w-3 h-3 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.7s' }}></div>
        <div className="absolute bottom-1/2 left-1/4 w-3 h-3 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '4.2s', animationDelay: '1.2s' }}></div>

        {/* Secondary color floating particles */}
        <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '4.5s', animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/4 right-1/2 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '0.3s' }}></div>
        <div className="absolute bottom-1/5 left-1/3 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3.8s', animationDelay: '1.8s' }}></div>

        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/5 w-8 h-8 border border-eclipse-400/40 rotate-45 animate-float-fast"></div>
        <div className="absolute bottom-1/3 right-1/5 w-12 h-12 border border-red-500/30 rounded-md rotate-12 animate-float-reverse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-2/3 left-1/3 w-10 h-10 border border-eclipse-400/30 rotate-30 animate-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/5 right-1/3 w-14 h-14 border border-red-500/20 rounded-md rotate-[20deg] animate-float-slow" style={{ animationDelay: '1.5s' }}></div>

        {/* Additional decorative elements */}
        <div className="absolute top-1/2 left-1/4 w-20 h-1 bg-gradient-to-r from-eclipse-400/0 via-eclipse-400/30 to-eclipse-400/0 rotate-45 animate-float-slow"></div>
        <div className="absolute bottom-1/3 right-1/3 w-32 h-1 bg-gradient-to-r from-red-500/0 via-red-500/20 to-red-500/0 -rotate-30 animate-float" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute top-1/3 right-1/2 w-24 h-1 bg-gradient-to-r from-eclipse-400/0 via-eclipse-400/20 to-eclipse-400/0 rotate-[60deg] animate-float-reverse" style={{ animationDelay: '1.2s' }}></div>

        {/* Left content */}
        <div className="z-10 max-w-3xl py-16 md:py-24">
          <div className="overflow-hidden">
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold mb-8 animate-fadeInUp">
              <span className="text-white inline-block">Artificial Intelligence</span>
              <br />
              <span className="text-eclipse-400 inline-block animate-fadeInUp relative" style={{ animationDelay: '0.3s' }}>
                for Your Business
                <div className="absolute -bottom-2 left-0 right-0 h-2 bg-eclipse-400/20 -z-10 transform -rotate-1"></div>
              </span>
            </h1>
          </div>

          <div className="mt-8 mb-12 border-l-4 border-eclipse-400 pl-6 animate-fadeInUp relative" style={{ animationDelay: '0.6s' }}>
            {/* Floating particles around mission statement */}
            <div className="absolute -left-2 top-1/4 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
            <div className="absolute -left-3 bottom-1/4 w-2 h-2 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>

            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-white">
              Our mission is to <span className="text-eclipse-400 font-medium">unleash the full potential</span> of artificial intelligence to <span className="text-eclipse-400 font-medium">transform industries</span>, making them smarter, more efficient, and highly adaptable.
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-white mt-4">
              We envision a future where AI is <span className="text-eclipse-400 font-medium">seamlessly integrated</span> into everyday operations, driving progress and innovation.
            </p>
          </div>

          <p className="text-xl md:text-2xl mb-12 text-eclipse-400 max-w-xl animate-fadeInUp font-medium" style={{ animationDelay: '0.9s' }}>
            Transform your operations with agentic AI and expert resources.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
            <button className="px-10 py-5 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-lg font-medium rounded-lg hover:from-eclipse-500 hover:to-eclipse-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/30 group relative overflow-hidden">
              <span className="relative z-10 flex items-center justify-center">
                Get Started
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-eclipse-500 to-eclipse-600 transition-transform duration-500 transform translate-x-full group-hover:translate-x-0 opacity-0 group-hover:opacity-100"></div>
            </button>

            <button className="px-10 py-5 bg-transparent border-2 border-eclipse-400 text-eclipse-400 text-lg font-medium rounded-lg hover:bg-eclipse-900 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/20 group">
              <span className="flex items-center justify-center">
                Login
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Right content - Enhanced 3D visualization */}
        <div className="hidden md:block z-10 w-full max-w-xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
          <div className="relative">
            {/* 3D-like AI visualization */}
            <div className="w-full h-[500px] rounded-2xl bg-gradient-to-br from-eclipse-700/80 to-eclipse-900/80 shadow-2xl overflow-hidden relative animate-float">
              {/* Glow effects */}
              <div className="absolute -inset-4 bg-eclipse-400/10 rounded-xl blur-xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-eclipse-400/15 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-red-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

              <div className="absolute inset-0 opacity-30">
                {/* Radial gradient overlay */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(134,134,172,0.3)_0%,_transparent_60%)]"></div>

                {/* Animated grid lines */}
                <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                {/* Floating elements */}
                <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-white/20 rounded-lg animate-float-fast"></div>
                <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-white/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-white/20 rounded-lg animate-float-reverse" style={{ animationDelay: '1s' }}></div>

                {/* Additional floating elements */}
                <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-red-500/20 rounded-lg animate-float-slow" style={{ animationDelay: '1.5s' }}></div>
                <div className="absolute top-1/3 right-1/5 w-10 h-10 bg-eclipse-400/30 rounded-md animate-float" style={{ animationDelay: '2s' }}></div>
              </div>

              {/* Center brain or AI visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-white/5 flex items-center justify-center animate-pulse" style={{ animationDuration: '3s' }}>
                  <div className="w-56 h-56 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-white/15 flex items-center justify-center">
                      <div className="w-40 h-40 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-eclipse-400/30 flex items-center justify-center">
                          <div className="w-24 h-24 rounded-full bg-eclipse-400/40 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-eclipse-400/50"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <line x1="30%" y1="20%" x2="70%" y2="30%" stroke="rgba(134, 134, 172, 0.3)" strokeWidth="1" />
                <line x1="20%" y1="40%" x2="60%" y2="60%" stroke="rgba(134, 134, 172, 0.3)" strokeWidth="1" />
                <line x1="70%" y1="70%" x2="30%" y2="80%" stroke="rgba(134, 134, 172, 0.3)" strokeWidth="1" />
                <line x1="80%" y1="30%" x2="40%" y2="50%" stroke="rgba(134, 134, 172, 0.3)" strokeWidth="1" />

                {/* Animated dots on lines */}
                <circle className="animate-ping" cx="50%" cy="25%" r="2" fill="rgba(134, 134, 172, 0.8)" style={{ animationDuration: '3s' }} />
                <circle className="animate-ping" cx="40%" cy="50%" r="2" fill="rgba(134, 134, 172, 0.8)" style={{ animationDuration: '4s', animationDelay: '1s' }} />
                <circle className="animate-ping" cx="50%" cy="75%" r="2" fill="rgba(134, 134, 172, 0.8)" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
                <circle className="animate-ping" cx="60%" cy="45%" r="2" fill="rgba(134, 134, 172, 0.8)" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }} />
              </svg>

              {/* Particle effects */}
              <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
              <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-8 md:px-16 lg:px-24 bg-eclipse-800 relative overflow-hidden">
        <div className="absolute inset-0 z-0 grid-bg opacity-20"></div>

        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-eclipse-400/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-red-500/5 rounded-full blur-3xl animate-float-reverse"></div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-eclipse-400/10 rounded-full animate-spin-slow opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/5 w-24 h-24 border border-red-500/10 rounded-full animate-spin-slow opacity-20" style={{ animationDirection: 'reverse' }}></div>

        {/* Floating particles */}
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-eclipse-400/80 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto z-10 relative">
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

              <div className="text-eclipse-400 mb-4 text-xl relative inline-block animate-float-fast">
                About Us
                <div className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gradient-to-r from-eclipse-400/80 to-red-500/50"></div>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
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

              <p className="text-xl text-white/90 mb-10 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
In 2023, three friends united by vision and passion founded Evo iNtoo in the heart of a thriving tech hub.
Born from late-night ideas and boundless curiosity, we set out to blend human insight with the brilliance of AI.
Our journey began with a simple mission: revolutionize industries and empower people through intelligent innovation.
Driven by fearless thinking and relentless dedication, we transformed dreams into reality, one breakthrough at a time.
At Evo iNtoo, curiosity is celebrated, failure is a lesson, and every success is shared.
We build smart tools, automate businesses, and create platforms that make everyday life better.
Clients are inspired not just by our technology, but by our energy, empathy, and integrity.
Today, Evo iNtoo is more than a company - it’s a movement shaping the future with AI.
Our commitment remains: solve real-world problems with intelligence, imagination, and heart.
Welcome to Evo iNtoo - where ideas evolve into impact.              </p>



              <div className="flex flex-wrap gap-6 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
                <button className="px-10 py-4 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-lg font-medium rounded hover:from-eclipse-500 hover:to-eclipse-600 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/20 duration-300 relative overflow-hidden group">
                  <span className="relative z-10">Read More</span>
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
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-8 md:px-16 lg:px-24 bg-[#0F0E47] relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-[#8686AC] mb-4 text-2xl inline-block relative animate-float-fast">
              Our Services
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#8686AC]/80 via-red-500/50 to-[#8686AC]/80"></div>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Our Excellent
              <span className="relative inline-block mx-2">
                AI Solutions
                <div className="absolute bottom-2 left-0 right-0 h-3 bg-red-500/20 -z-10 transform -rotate-1"></div>
              </span>
              for Your Business
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-white/80 mt-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              We understand that every business is distinctive, which is why our AI solutions are designed to be highly customizable.
              Whether you're in retail, healthcare, finance, manufacturing, or any other industry, we have the expertise to adapt
              our AI technologies to meet your specific requirements.
            </p>
          </div>

          <div className="flex flex-wrap -mx-4">
            {/* Card 1 - AI-Powered Automation */}
            <div className="w-full md:w-1/2 px-4 mb-8 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <div className="bg-[#272757] border-2 border-[#8686AC]/50 rounded-lg p-8 shadow-xl h-full hover:shadow-[#8686AC]/30 hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 animate-glow">
                <div className="relative">
                  <div className="w-20 h-20 bg-[#0F0E47] rounded-lg flex items-center justify-center mb-8 group-hover:bg-[#8686AC] transition-colors duration-500">
                    <div className="text-[#8686AC] text-4xl group-hover:text-white transition-colors duration-500 group-hover:scale-110 transform">⚙️</div>
                  </div>
                  {/* Floating particle */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-[#8686AC]/80 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-[#8686AC] transition-colors duration-300">AI-Powered Automation</h3>
                <p className="text-xl text-white/80 mb-8">
                  At Evo iNtoo, we believe that automation is the key to unlocking efficiency and productivity. Our AI-powered automation solutions are designed to take care of repetitive and time-consuming tasks, allowing your business to focus on what truly matters.
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-[#8686AC] text-xl group-hover:translate-x-2 transition-transform duration-300">Learn more</div>
                  <div className="w-12 h-12 rounded-full border border-[#8686AC]/50 flex items-center justify-center text-[#8686AC] group-hover:bg-[#8686AC] group-hover:text-white transition-all duration-500">
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 - Predictive Analytics */}
            <div className="w-full md:w-1/2 px-4 mb-8 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              <div className="bg-[#272757] border-2 border-red-500/50 rounded-lg p-8 shadow-xl h-full hover:shadow-red-500/30 hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 animate-glow">
                <div className="relative">
                  <div className="w-20 h-20 bg-[#0F0E47] rounded-lg flex items-center justify-center mb-8 group-hover:bg-red-500 transition-colors duration-500">
                    <div className="text-red-500 text-4xl group-hover:text-white transition-colors duration-500 group-hover:scale-110 transform">📊</div>
                  </div>
                  {/* Floating particle */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-red-500 transition-colors duration-300">Predictive Analytics</h3>
                <p className="text-xl text-white/80 mb-8">
                  In an ever-changing business landscape, accurate predictions are a competitive advantage. Evo iNtoo's predictive analytics solutions leverage advanced machine learning algorithms to analyze vast datasets and provide you with insights.
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-red-500 text-xl group-hover:translate-x-2 transition-transform duration-300">Learn more</div>
                  <div className="w-12 h-12 rounded-full border border-red-500/50 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all duration-500">
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 - Custom AI Development */}
            <div className="w-full md:w-1/2 px-4 mb-8 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
              <div className="bg-[#272757] border-2 border-[#8686AC]/50 rounded-lg p-8 shadow-xl h-full hover:shadow-[#8686AC]/30 hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 animate-glow">
                <div className="relative">
                  <div className="w-20 h-20 bg-[#0F0E47] rounded-lg flex items-center justify-center mb-8 group-hover:bg-[#8686AC] transition-colors duration-500">
                    <div className="text-[#8686AC] text-4xl group-hover:text-white transition-colors duration-500 group-hover:scale-110 transform">🧠</div>
                  </div>
                  {/* Floating particle */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-[#8686AC]/80 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-[#8686AC] transition-colors duration-300">Custom AI Development</h3>
                <p className="text-xl text-white/80 mb-8">
                  At Evo iNtoo, we understand that every business is unique. We offer custom AI development services to address your specific challenges and opportunities. Whether you need a bespoke AI solution or want to integrate AI into your existing systems.
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-[#8686AC] text-xl group-hover:translate-x-2 transition-transform duration-300">Learn more</div>
                  <div className="w-12 h-12 rounded-full border border-[#8686AC]/50 flex items-center justify-center text-[#8686AC] group-hover:bg-[#8686AC] group-hover:text-white transition-all duration-500">
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 - AI-Enhanced Creativity */}
            <div className="w-full md:w-1/2 px-4 mb-8 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
              <div className="bg-[#272757] border-2 border-red-500/50 rounded-lg p-8 shadow-xl h-full hover:shadow-red-500/30 hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 animate-glow">
                <div className="relative">
                  <div className="w-20 h-20 bg-[#0F0E47] rounded-lg flex items-center justify-center mb-8 group-hover:bg-red-500 transition-colors duration-500">
                    <div className="text-red-500 text-4xl group-hover:text-white transition-colors duration-500 group-hover:scale-110 transform">🎨</div>
                  </div>
                  {/* Floating particle */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}></div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-red-500 transition-colors duration-300">AI-Enhanced Creativity</h3>
                <p className="text-xl text-white/80 mb-8">
                  Unleash the power of AI to supercharge your creativity. Evo iNtoo's AI-enhanced creativity solutions are perfect for content generation, design, and marketing. Let our algorithms assist your creative teams in producing compelling content.
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-red-500 text-xl group-hover:translate-x-2 transition-transform duration-300">Learn more</div>
                  <div className="w-12 h-12 rounded-full border border-red-500/50 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all duration-500">
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-8 md:px-16 lg:px-24 bg-[#272757] relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 z-0 grid-bg opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#8686AC]/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-red-500/5 rounded-full blur-3xl animate-float-reverse"></div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-[#8686AC]/10 rounded-full animate-spin-slow opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/5 w-24 h-24 border border-red-500/10 rounded-full animate-spin-slow opacity-20" style={{ animationDirection: 'reverse' }}></div>

        {/* Floating particles */}
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#8686AC]/80 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-6 py-2 bg-[#8686AC]/10 rounded-full text-[#8686AC] text-xl font-medium mb-6 animate-float-fast">
              Our Products
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-12 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Explore Our
              <span className="relative inline-block mx-2">
                AI Solutions
                <div className="absolute bottom-2 left-0 right-0 h-3 bg-red-500/20 -z-10 transform -rotate-1"></div>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 - Fire.ai */}
            <div className="group relative overflow-hidden rounded-2xl animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-[#8686AC]/80 to-[#0F0E47] opacity-90 z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1000')] bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-[#0F0E47]/50 z-0"></div>

              {/* Network overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYyMCIgc3Ryb2tlLXdpZHRoPSIxIj48Y2lyY2xlIGN4PSI0MDAiIGN5PSI0MDAiIHI9IjIwMCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjQwMCIgcj0iMTAwIi8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNDAwIiByPSIzMDAiLz48L2c+PC9zdmc+')] bg-cover bg-center opacity-30 z-20"></div>

              {/* Content */}
              <div className="relative h-96 p-8 flex flex-col justify-end z-30">
                <div className="inline-block px-4 py-2 bg-[#0F0E47]/80 rounded-full text-[#8686AC] text-sm font-medium mb-4 backdrop-blur-sm">
                  AI-Powered Automation
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#8686AC] transition-colors duration-300">
                  Fire.ai
                </h3>
                <p className="text-white/80 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  An advanced AI-powered fire detection system that uses computer vision to identify potential fire hazards in real-time, providing early warnings and automated emergency responses.
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-[#8686AC] flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#8686AC] transition-all duration-300 transform group-hover:translate-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                {/* Floating particles */}
                <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
              </div>
            </div>

            {/* Product 2 - Interviewer.ai */}
            <div className="group relative overflow-hidden rounded-2xl animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/80 to-[#0F0E47] opacity-90 z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000')] bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-[#0F0E47]/50 z-0"></div>

              {/* Network overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYyMCIgc3Ryb2tlLXdpZHRoPSIxIj48Y2lyY2xlIGN4PSI0MDAiIGN5PSI0MDAiIHI9IjIwMCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjQwMCIgcj0iMTAwIi8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNDAwIiByPSIzMDAiLz48L2c+PC9zdmc+')] bg-cover bg-center opacity-30 z-20"></div>

              {/* Content */}
              <div className="relative h-96 p-8 flex flex-col justify-end z-30">
                <div className="inline-block px-4 py-2 bg-[#0F0E47]/80 rounded-full text-red-500 text-sm font-medium mb-4 backdrop-blur-sm">
                  Predictive Analytics
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors duration-300">
                  Interviewer.ai
                </h3>
                <p className="text-white/80 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  A sophisticated AI-driven interview assistant that helps recruiters conduct more effective interviews by analyzing candidate responses, suggesting follow-up questions, and providing insights into candidate suitability.
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white group-hover:bg-white group-hover:text-red-500 transition-all duration-300 transform group-hover:translate-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                {/* Floating particles */}
                <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
              </div>
            </div>

            {/* Product 3 - CaughtUp.ai */}
            <div className="group relative overflow-hidden rounded-2xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-[#8686AC]/80 to-[#0F0E47] opacity-90 z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000')] bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-[#0F0E47]/50 z-0"></div>

              {/* Network overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYyMCIgc3Ryb2tlLXdpZHRoPSIxIj48Y2lyY2xlIGN4PSI0MDAiIGN5PSI0MDAiIHI9IjIwMCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjQwMCIgcj0iMTAwIi8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNDAwIiByPSIzMDAiLz48L2c+PC9zdmc+')] bg-cover bg-center opacity-30 z-20"></div>

              {/* Content */}
              <div className="relative h-96 p-8 flex flex-col justify-end z-30">
                <div className="inline-block px-4 py-2 bg-[#0F0E47]/80 rounded-full text-[#8686AC] text-sm font-medium mb-4 backdrop-blur-sm">
                  AI-Enhanced Creativity
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#8686AC] transition-colors duration-300">
                  CaughtUp.ai
                </h3>
                <p className="text-white/80 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  An intelligent content summarization tool that uses natural language processing to analyze meetings, articles, and documents, providing concise summaries and key insights to help users stay informed without information overload.
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-[#8686AC] flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#8686AC] transition-all duration-300 transform group-hover:translate-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                {/* Floating particles */}
                <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-8 md:px-16 lg:px-24 bg-eclipse-800 relative overflow-hidden">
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
              Get In Touch
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-eclipse-400/80 via-red-500/50 to-eclipse-400/80"></div>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Contact Us
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-white/80 mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              Have questions about our AI solutions? Ready to transform your business with cutting-edge technology?
              Our team is here to help you navigate the world of artificial intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-eclipse-900/50 p-8 rounded-2xl border border-eclipse-400/20 shadow-xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <h3 className="text-3xl font-bold text-white mb-6">Send Us a Message</h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-white text-lg mb-2">Name</label>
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
                  <label htmlFor="subject" className="block text-white text-lg mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white text-lg mb-2">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    className="w-full bg-eclipse-800 border border-eclipse-400/30 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-eclipse-400 transition-colors"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-xl font-medium rounded-lg hover:from-eclipse-500 hover:to-eclipse-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/30 w-full"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
              <h3 className="text-3xl font-bold text-white mb-8">Contact Information</h3>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-eclipse-900 flex items-center justify-center mr-4 text-eclipse-400 text-2xl">
                    📍
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">Our Location</h4>
                    <p className="text-white/80 text-lg">Salem, Tamil Nadu, India</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-eclipse-900 flex items-center justify-center mr-4 text-eclipse-400 text-2xl">
                    📞
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">Phone Number</h4>
                    <p className="text-white/80 text-lg">+91 9025-660802</p>
                    <p className="text-white/80 text-lg">94894-08720</p>
                    <p className="text-white/80 text-lg">80722-29191</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-eclipse-900 flex items-center justify-center mr-4 text-eclipse-400 text-2xl">
                    ✉️
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">Email Address</h4>
                    <p className="text-white/80 text-lg">evointoo@gmail.com</p>
                  </div>
                </div>

                <div className="pt-8">
                  <h4 className="text-xl font-semibold text-white mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    {[
                      {
                        name: 'twitter',
                        icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                      },
                      {
                        name: 'facebook',
                        icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                      },
                      {
                        name: 'instagram',
                        icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                      },
                      {
                        name: 'linkedin',
                        icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                      },
                      {
                        name: 'youtube',
                        icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" /></svg>
                      }
                    ].map((social, index) => (
                      <a
                        key={social.name}
                        href="#"
                        className="w-12 h-12 rounded-full bg-eclipse-900 flex items-center justify-center text-eclipse-400 hover:bg-eclipse-400 hover:text-white transition-all duration-300 hover:scale-110"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <CustomFooter />
    </div>
  )
}

export default App
