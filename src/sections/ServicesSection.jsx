import { motion } from 'framer-motion';
import { FiBrain, FiDatabase, FiTrendingUp, FiSettings } from 'react-icons/fi';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      icon: <FiBrain className="text-4xl" />,
      title: 'AI Consulting',
      description: 'Strategic guidance on implementing AI solutions tailored to your business needs and objectives.',
      color: 'from-primary to-purple-500',
    },
    {
      id: 2,
      icon: <FiDatabase className="text-4xl" />,
      title: 'Machine Learning Solutions',
      description: 'Custom ML models that analyze patterns, make predictions, and automate decision-making processes.',
      color: 'from-secondary to-emerald-500',
    },
    {
      id: 3,
      icon: <FiTrendingUp className="text-4xl" />,
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with our advanced analytics and visualization tools.',
      color: 'from-blue-500 to-primary',
    },
    {
      id: 4,
      icon: <FiSettings className="text-4xl" />,
      title: 'Automation Systems',
      description: 'Streamline operations and reduce costs with intelligent automation solutions for repetitive tasks.',
      color: 'from-amber-500 to-secondary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="section bg-gray-50 dark:bg-dark-900">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our AI Services</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            We offer a comprehensive suite of AI-powered solutions designed to transform your business operations and drive growth.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="bg-white dark:bg-dark-800 rounded-xl shadow-lg overflow-hidden group"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="p-6">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-primary font-medium hover:underline"
                >
                  Learn More
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="#contact"
            className="btn btn-primary inline-flex items-center"
          >
            Discuss Your Project
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
