import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const TeamSection = () => {
  const [activeTeamMember, setActiveTeamMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      role: 'Chief AI Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      bio: 'Dr. Chen has over 15 years of experience in AI research and development. She holds a Ph.D. in Computer Science from MIT and has published numerous papers on machine learning algorithms.',
      expertise: ['Machine Learning', 'Neural Networks', 'AI Ethics'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sarah@evointoo.com',
      },
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      bio: 'Michael leads our technology strategy and implementation. With a background in software engineering and cloud architecture, he ensures our solutions are scalable, secure, and efficient.',
      expertise: ['Cloud Architecture', 'Software Engineering', 'System Design'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'michael@evointoo.com',
      },
    },
    {
      id: 3,
      name: 'Aisha Patel',
      role: 'Data Science Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      bio: 'Aisha specializes in transforming complex data into actionable insights. She has led data science teams at several Fortune 500 companies before joining Evointoo.',
      expertise: ['Data Analytics', 'Predictive Modeling', 'Statistical Analysis'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'aisha@evointoo.com',
      },
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'AI Solutions Architect',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      bio: 'David designs and implements custom AI solutions for our clients. His expertise in both software development and machine learning allows him to create integrated systems that deliver real business value.',
      expertise: ['Solution Architecture', 'ML Implementation', 'API Design'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'david@evointoo.com',
      },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="team" className="section bg-gray-50 dark:bg-dark-900">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expert Team</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            Meet the brilliant minds behind our AI innovations, bringing together expertise from diverse fields.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              className="bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              variants={itemVariants}
              onClick={() => setActiveTeamMember(member)}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <div className="flex justify-center space-x-4">
                      <a
                        href={member.social.linkedin}
                        className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-primary transition-colors duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiLinkedin />
                      </a>
                      <a
                        href={member.social.twitter}
                        className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-primary transition-colors duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiTwitter />
                      </a>
                      <a
                        href={`mailto:${member.social.email}`}
                        className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-primary transition-colors duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiMail />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.slice(0, 2).map((skill, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded-full text-gray-600 dark:text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                  {member.expertise.length > 2 && (
                    <span className="text-xs bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded-full text-gray-600 dark:text-gray-300">
                      +{member.expertise.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Member Modal */}
        <AnimatePresence>
          {activeTeamMember && (
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTeamMember(null)}
            >
              <motion.div
                className="bg-white dark:bg-dark-800 rounded-xl max-w-2xl w-full overflow-hidden"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5">
                    <img
                      src={activeTeamMember.image}
                      alt={activeTeamMember.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{activeTeamMember.name}</h3>
                        <p className="text-primary font-medium">{activeTeamMember.role}</p>
                      </div>
                      <button
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => setActiveTeamMember(null)}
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
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {activeTeamMember.bio}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold mb-2">Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {activeTeamMember.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="text-sm bg-gray-100 dark:bg-dark-700 px-3 py-1 rounded-full text-gray-600 dark:text-gray-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <a
                        href={activeTeamMember.social.linkedin}
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-colors duration-300"
                      >
                        <FiLinkedin size={20} />
                      </a>
                      <a
                        href={activeTeamMember.social.twitter}
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-colors duration-300"
                      >
                        <FiTwitter size={20} />
                      </a>
                      <a
                        href={`mailto:${activeTeamMember.social.email}`}
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-colors duration-300"
                      >
                        <FiMail size={20} />
                      </a>
                    </div>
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

export default TeamSection;
