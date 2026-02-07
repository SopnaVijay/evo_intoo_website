import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiAward } from 'react-icons/fi';

const AboutSection = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="section bg-light dark:bg-dark">
      <div className="container">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Evointoo</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-lg"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/20 rounded-lg"></div>
              
              <div className="relative z-10 rounded-lg overflow-hidden shadow-xl">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-primary/90 to-secondary/90 p-8 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Pioneering AI Excellence</h3>
                    <p className="text-lg opacity-90">
                      Founded in 2020, Evointoo has been at the forefront of AI innovation, 
                      delivering transformative solutions across industries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6">Our Story</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              At Evointoo, we believe in the transformative power of artificial intelligence to solve complex problems and create new possibilities. Our team of experts combines deep technical knowledge with industry expertise to deliver AI solutions that drive real business value.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              We work closely with our clients to understand their unique challenges and develop customized AI strategies that align with their business objectives. Our collaborative approach ensures that our solutions are not only technically sound but also practical and impactful.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Mission */}
              <motion.div 
                className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FiTarget className="text-primary text-2xl" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Our Mission</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  To empower organizations with AI solutions that drive innovation and sustainable growth.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div 
                className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <FiEye className="text-secondary text-2xl" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Our Vision</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  To be the global leader in creating AI solutions that positively impact businesses and society.
                </p>
              </motion.div>

              {/* Values */}
              <motion.div 
                className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FiAward className="text-primary text-2xl" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Our Values</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Excellence, innovation, integrity, collaboration, and client success drive everything we do.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
