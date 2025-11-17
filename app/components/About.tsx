'use client';

import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { FaCode, FaMobile, FaRobot, FaLightbulb } from 'react-icons/fa';
import Image from 'next/image';

const About = () => {
  const interests = [
    {
      icon: <FaCode size={40} />,
      title: 'Full-Stack Development',
      description: 'Building scalable web applications with modern frameworks and best practices',
    },
    {
      icon: <FaMobile size={40} />,
      title: 'Mobile Development',
      description: 'Creating cross-platform mobile apps with Flutter and Dart',
    },
    {
      icon: <FaRobot size={40} />,
      title: 'IoT Systems',
      description: 'Designing smart solutions with ESP32, MQTT, and cloud integration',
    },
    {
      icon: <FaLightbulb size={40} />,
      title: 'AI Integration',
      description: 'Leveraging LLMs and AI tools to enhance application capabilities',
    },
  ];

  return (
    <section
      id="about"
      className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about my journey and what drives me"
        />

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-12 sm:mb-14 md:mb-16">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <Image
                          src="/chaloemsak02.jpg"   // <-- replace with your file location
                          alt="Profile"
                          width={800}
                          height={800}
                          className="object-cover"
                        />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              Computer Engineering Student & Developer
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I am currently pursuing my degree in Computer Engineering, where I have developed a strong 
              foundation in both software and hardware development. My passion lies in creating innovative 
              solutions that bridge the gap between technology and real-world problems.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              From building full-stack web applications to developing IoT systems and mobile apps, 
              I enjoy working across the entire technology stack. I am particularly excited about 
              integrating AI and machine learning capabilities into practical applications, exploring 
              how cutting-edge technologies can make meaningful impacts.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              As a fast learner and problem solver, I am constantly expanding my skill set and staying 
              updated with the latest industry trends. My goal is to grow into a versatile full-stack 
              software engineer who can deliver robust, user-centric solutions.
            </p>
          </motion.div>
        </div>

        {/* Interest Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {interests.map((interest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">
                {interest.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {interest.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;