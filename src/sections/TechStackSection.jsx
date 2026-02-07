import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiCloud, FiLayers } from 'react-icons/fi';

const TechStackSection = () => {
  const techCategories = [
    {
      id: 1,
      icon: <FiCode />,
      title: 'AI & Machine Learning',
      technologies: [
        { name: 'TensorFlow', level: 90 },
        { name: 'PyTorch', level: 85 },
        { name: 'Scikit-Learn', level: 95 },
        { name: 'Keras', level: 88 },
        { name: 'NLTK', level: 80 },
      ],
    },
    {
      id: 2,
      icon: <FiDatabase />,
      title: 'Data Processing',
      technologies: [
        { name: 'Apache Spark', level: 85 },
        { name: 'Hadoop', level: 80 },
        { name: 'Pandas', level: 95 },
        { name: 'Dask', level: 75 },
        { name: 'SQL', level: 90 },
      ],
    },
    {
      id: 3,
      icon: <FiCloud />,
      title: 'Cloud Infrastructure',
      technologies: [
        { name: 'AWS', level: 92 },
        { name: 'Google Cloud', level: 88 },
        { name: 'Azure', level: 85 },
        { name: 'Kubernetes', level: 80 },
        { name: 'Docker', level: 90 },
      ],
    },
    {
      id: 4,
      icon: <FiLayers />,
      title: 'Development Tools',
      technologies: [
        { name: 'Python', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'Java', level: 85 },
        { name: 'C++', level: 80 },
        { name: 'Git', level: 92 },
      ],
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
    <section id="tech-stack" className="section bg-white dark:bg-dark">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Tech Stack</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            We leverage cutting-edge technologies to build powerful AI solutions that drive business transformation.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {techCategories.map((category) => (
            <motion.div
              key={category.id}
              className="bg-gray-50 dark:bg-dark-800 rounded-xl p-6 shadow-md"
              variants={itemVariants}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-2xl mr-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.technologies.map((tech, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{tech.name}</span>
                      <span className="text-gray-500 dark:text-gray-400">{tech.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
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
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
            Our team continuously explores and adopts new technologies to ensure we deliver the most innovative and effective solutions for our clients.
          </p>
          <a
            href="#contact"
            className="btn btn-outline inline-flex items-center"
          >
            Discuss Your Technology Needs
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

export default TechStackSection;
