import { useState, useEffect } from 'react';

const SplashScreen = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Show the "Enter" button after 2 seconds
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 2000);

    // Auto-proceed after 6 seconds if user doesn't click
    const autoTimer = setTimeout(() => {
      handleEnter();
    }, 6000);

    return () => {
      clearTimeout(buttonTimer);
      clearTimeout(autoTimer);
    };
  }, []);

  const handleEnter = () => {
    setFadeOut(true);
    setTimeout(() => {
      onComplete();
    }, 1000); // Wait for fade out animation to complete
  };

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-1000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, #272757 0%, #0F0E47 100%)'
      }}
    >
      <div className="relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-eclipse-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 left-1/4 w-72 h-72 bg-eclipse-900/15 rounded-full blur-3xl animate-float-reverse"></div>

        {/* Decorative elements */}
        <div className="absolute top-1/3 right-1/4 w-32 h-32 border border-eclipse-400/20 rounded-full animate-spin-slow opacity-30"></div>
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border border-eclipse-400/20 rounded-full animate-spin-slow opacity-30" style={{ animationDirection: 'reverse', animationDuration: '20s' }}></div>

        {/* Floating particles */}
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-eclipse-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-red-500/80 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}></div>

        <div className="text-center px-8 py-16 relative z-10">
          {/* Logo */}
          <div className="flex items-center justify-center mb-10 group">
            <div className="text-7xl md:text-8xl font-bold text-white group-hover:text-eclipse-400 transition-colors duration-300">Evo</div>
            <div className="relative mx-3 animate-float">
              {/* RGB color cards */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-red-500 transform rotate-12 group-hover:scale-110 transition-transform duration-300 shadow-lg"></div>
              <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500 absolute top-2 left-2 transform rotate-12 group-hover:scale-110 transition-transform duration-300 shadow-lg"></div>
              <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-500 absolute top-4 left-4 transform rotate-12 group-hover:scale-110 transition-transform duration-300 shadow-lg"></div>
            </div>
            <div className="text-7xl md:text-8xl font-bold text-white group-hover:text-eclipse-400 transition-colors duration-300">iNtoo</div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold text-white mb-10 animate-fadeInUp">
            Welcome to the Future
          </h1>

          <p className="text-3xl md:text-4xl text-eclipse-400 max-w-2xl mx-auto mb-16 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            Artificial Intelligence for Your Business
          </p>

          <div className="animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            {showButton && (
              <button
                onClick={handleEnter}
                className="px-16 py-6 bg-gradient-to-r from-eclipse-400 to-eclipse-500 text-white text-2xl md:text-3xl font-medium rounded-lg hover:from-eclipse-500 hover:to-eclipse-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-eclipse-400/30 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Enter
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 ml-3 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-eclipse-500 to-eclipse-600 transition-transform duration-500 transform translate-x-full group-hover:translate-x-0 opacity-0 group-hover:opacity-100"></div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
