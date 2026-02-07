import { motion } from 'framer-motion';
import { 
  FiActivity, 
  FiDollarSign, 
  FiShoppingBag, 
  FiTruck, 
  FiHome, 
  FiShield, 
  FiServer, 
  FiUsers 
} from 'react-icons/fi';

const IndustriesSection = () => {
  const industries = [
    {
      id: 1,
      icon: <FiActivity />,
      name: 'Healthcare',
      description: 'Improving patient outcomes with predictive analytics and personalized medicine.',
    },
    {
      id: 2,
      icon: <FiDollarSign />,
      name: 'Finance',
      description: 'Enhancing risk assessment, fraud detection, and automated trading systems.',
    },
    {
      id: 3,
      icon: <FiShoppingBag />,
      name: 'Retail',
      description: 'Optimizing inventory, personalizing customer experiences, and forecasting trends.',
    },
    {
      id: 4,
      icon: <FiTruck />,
      name: 'Manufacturing',
      description: 'Streamlining production, predictive maintenance, and quality control.',
    },
    {
      id: 5,
      icon: <FiHome />,
      name: 'Real Estate',
      description: 'Market analysis, property valuation, and investment opportunity identification.',
    },
    {
      id: 6,
      icon: <FiShield />,
      name: 'Insurance',
      description: 'Risk assessment, claims processing, and fraud detection automation.',
    },
    {
      id: 7,
      icon: <FiServer />,
      name: 'Technology',
      description: 'Enhancing products with AI capabilities and optimizing operations.',
    },
    {
      id: 8,
      icon: <FiUsers />,
      name: 'Education',
      description: 'Personalized learning experiences and administrative process automation.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="industries" className="section bg-white dark:bg-dark">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            Our AI solutions are tailored to meet the unique challenges and opportunities across various industries.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.id}
              className="bg-gray-50 dark:bg-dark-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="w-16 h-16 mx-auto bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center text-primary text-2xl mb-4">
                {industry.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{industry.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-2xl font-bold mb-3">Don't see your industry?</h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-xl">
                Our AI solutions can be customized for virtually any industry. Contact us to discuss how we can help your specific business needs.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="#contact" className="btn btn-primary whitespace-nowrap">
                Get in Touch
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesSection;
