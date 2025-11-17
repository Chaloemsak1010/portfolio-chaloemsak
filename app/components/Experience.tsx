'use client';

import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { FaBriefcase, FaChalkboardTeacher } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'Freelance Web Developer',
      organization: 'Self-Employed',
      period: '2025 – Present',
      type: 'Freelance',
      icon: <FaBriefcase />,
      description: [
        'Developed professional websites for various clients including SJS Canopy, a 4x4 SUV hardtop exporter',
        'Delivered custom responsive web solutions tailored to specific business requirements',
        'Implemented modern design principles with optimal performance and user experience',
        'Managed client communications, project timelines, and technical requirements',
      ],
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Figma'],
    },
    {
      title: 'Teaching Assistant',
      organization: 'RAISE MFU',
      period: '2025',
      type: 'Academic',
      icon: <FaChalkboardTeacher />,
      description: [
        'Supported students with UI/UX prototyping and design using Figma',
        'Assisted in classroom management and facilitated learning activities',
        'Provided technical guidance on design principles and best practices',
        'Helped students develop practical skills in user interface design',
      ],
      technologies: ['Figma', 'UI/UX Design', 'Prototyping', 'Teaching'],
    },
  ];

  return (
    <section
      id="experience"
      className="py-12 sm:py-16 md:py-20 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and contributions"
        />

        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline Line */}
              {index < experiences.length - 1 && (
                <div className="hidden md:block absolute left-1/2 top-20 w-0.5 h-full bg-blue-200 dark:bg-blue-800 transform -translate-x-1/2" />
              )}

              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0 ? 'md:text-right' : 'md:order-2'
                  }`}
                >
                  <div
                    className={`inline-block ${
                      index % 2 === 0 ? 'md:ml-auto' : ''
                    }`}
                  >
                    <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-3">
                      {exp.type}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-2">
                      {exp.organization}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 font-medium mb-4">
                      {exp.period}
                    </p>
                  </div>
                </div>

                {/* Icon Circle */}
                <div className="hidden md:flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg z-10"
                  >
                    {exp.icon}
                  </motion.div>
                </div>

                {/* Description Card */}
                <div
                  className={`${
                    index % 2 === 0 ? 'md:order-2' : ''
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg"
                  >
                    <ul className="space-y-3 mb-4">
                      {exp.description.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                        >
                          <span className="text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0">
                            ▹
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;