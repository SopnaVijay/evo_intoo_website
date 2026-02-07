import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 animate-gradient" />
        
        {/* Animated Circles */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
          animate={{ 
            x: [0, 50, 0], 
            y: [0, 30, 0],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
        
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          animate={{ 
            x: [0, -70, 0], 
            y: [0, 50, 0],
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              <span className="block">Pioneering the Future</span>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                With Artificial Intelligence
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
              Transforming businesses through cutting-edge AI solutions that drive innovation, efficiency, and growth.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
                <FiArrowRight className="ml-2" />
              </motion.a>
              
              <motion.a
                href="#services"
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Services
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* 3D-like AI visualization */}
              <div className="w-full h-[500px] rounded-2xl bg-gradient-to-br from-primary/80 to-secondary/80 shadow-xl overflow-hidden relative">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.2)_0%,_transparent_50%)]"></div>
                  
                  {/* Animated grid lines */}
                  <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  
                  {/* Floating elements */}
                  <motion.div 
                    className="absolute top-1/4 left-1/4 w-16 h-16 bg-white/20 rounded-lg"
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, 10, 0]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                  />
                  
                  <motion.div 
                    className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-white/20 rounded-full"
                    animate={{ 
                      y: [0, 30, 0],
                      x: [0, -20, 0]
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                  />
                  
                  <motion.div 
                    className="absolute top-1/2 right-1/4 w-20 h-20 bg-white/20 rounded-lg"
                    animate={{ 
                      y: [0, 15, 0],
                      rotate: [0, -5, 0]
                    }}
                    transition={{ 
                      duration: 3.5, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                  />
                </div>
                
                {/* Center brain or AI visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="w-48 h-48 rounded-full bg-white/10 flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                  >
                    <div className="w-40 h-40 rounded-full bg-white/20 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-white/30 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-white/40 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/50"></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
