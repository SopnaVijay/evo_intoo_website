import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CaseStudiesSection = () => {
  const [activeCase, setActiveCase] = useState(null);

  const caseStudies = [
    {
      id: 1,
      title: 'Predictive Maintenance for Manufacturing',
      client: 'TechManufacture Inc.',
      category: 'Manufacturing',
      image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Implemented an AI-driven predictive maintenance system that reduced equipment downtime by 37% and maintenance costs by 28%.',
      results: [
        'Reduced unplanned downtime by 37%',
        'Decreased maintenance costs by 28%',
        'Extended equipment lifespan by 15%',
        'ROI achieved within 8 months'
      ]
    },
    {
      id: 2,
      title: 'Customer Behavior Analysis Platform',
      client: 'GlobalRetail Co.',
      category: 'Retail',
      image: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Developed a machine learning platform that analyzes customer behavior patterns to optimize product placement and marketing strategies.',
      results: [
        'Increased conversion rates by 24%',
        'Improved customer retention by 18%',
        'Enhanced inventory management efficiency by 32%',
        '41% increase in targeted marketing campaign effectiveness'
      ]
    },
    {
      id: 3,
      title: 'Automated Fraud Detection System',
      client: 'SecureFinance Ltd.',
      category: 'Finance',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Created an advanced fraud detection system using deep learning algorithms that identifies suspicious transactions in real-time.',
      results: [
        'Reduced fraudulent transactions by 92%',
        'Saved approximately $4.7M annually',
        'Decreased false positives by 63%',
        'Processing time reduced from hours to milliseconds'
      ]
    },
    {
      id: 4,
      title: 'Personalized Patient Care Platform',
      client: 'HealthPlus Network',
      category: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Built an AI-powered platform that analyzes patient data to provide personalized treatment recommendations and improve care outcomes.',
      results: [
        'Improved treatment effectiveness by 31%',
        'Reduced hospital readmissions by 28%',
        'Increased patient satisfaction scores by 42%',
        'Streamlined clinical workflows, saving 15 hours per week per clinician'
      ]
    }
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="case-studies" className="section bg-gray-50 dark:bg-dark-900">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Case Studies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            Explore how our AI solutions have transformed businesses across various industries.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {caseStudies.map((caseStudy) => (
            <motion.div
              key={caseStudy.id}
              className="bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              variants={itemVariants}
              onClick={() => setActiveCase(caseStudy)}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="text-sm font-medium text-primary mb-2">{caseStudy.category}</div>
                <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {caseStudy.client}
                </p>
                <button
                  className="text-primary font-medium flex items-center hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveCase(caseStudy);
                  }}
                >
                  View Case Study
                  <svg
                    className="w-4 h-4 ml-1"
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
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {activeCase && (
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCase(null)}
            >
              <motion.div
                className="bg-white dark:bg-dark-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={activeCase.image}
                    alt={activeCase.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-sm font-medium text-primary mb-2">{activeCase.category}</div>
                      <h3 className="text-2xl font-bold mb-2">{activeCase.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {activeCase.client}
                      </p>
                    </div>
                    <button
                      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setActiveCase(null)}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        ></path>
                      </svg>
                    </button>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3">Challenge & Solution</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {activeCase.description}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Results</h4>
                    <ul className="space-y-2">
                      {activeCase.results.map((result, index) => (
                        <li key={index} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span className="text-gray-600 dark:text-gray-300">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-8 flex justify-end">
                    <button
                      className="btn btn-primary"
                      onClick={() => setActiveCase(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
