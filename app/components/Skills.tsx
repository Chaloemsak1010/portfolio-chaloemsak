'use client';

import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiFlutter,
  SiMysql,
  SiGithub,
  SiDocker,
  SiFigma,
  SiPrisma,
} from 'react-icons/si';
import { FaBrain, FaUsers, FaClock, FaLightbulb, FaComments } from 'react-icons/fa';

const Skills = () => {
  const technicalSkills = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React.js', icon: <SiReact /> },
        { name: 'Next.js', icon: <SiNextdotjs /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
        { name: 'JavaScript', icon: <SiJavascript /> },
        { name: 'TypeScript', icon: <SiTypescript /> },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', icon: <SiNodedotjs /> },
        { name: 'Express.js', icon: <SiExpress /> },
        { name: 'REST APIs', icon: <SiNodedotjs /> },
        { name: 'JWT Auth', icon: <SiNodedotjs /> },
        { name: 'Prisma ORM', icon: <SiPrisma /> },
      ],
    },
    {
      category: 'Mobile & IoT',
      skills: [
        { name: 'Flutter', icon: <SiFlutter /> },
        { name: 'ESP32', icon: <FaBrain /> },
        { name: 'MQTT', icon: <FaBrain /> },
        { name: 'C++', icon: <FaBrain /> },
      ],
    },
    {
      category: 'Tools & Database',
      skills: [
        { name: 'MySQL', icon: <SiMysql /> },
        { name: 'GitHub', icon: <SiGithub /> },
        { name: 'Docker', icon: <SiDocker /> },
        { name: 'Figma', icon: <SiFigma /> },
      ],
    },
  ];

  const softSkills = [
    { name: 'Problem-Solving', icon: <FaLightbulb /> },
    { name: 'Team Collaboration', icon: <FaUsers /> },
    { name: 'Fast Learner', icon: <FaBrain /> },
    { name: 'Communication', icon: <FaComments /> },
    { name: 'Time Management', icon: <FaClock /> },
    { name: 'Adaptability', icon: <FaBrain /> },
  ];

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 md:py-20 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Skills & Expertise"
          subtitle="Technologies and capabilities I work with"
        />

        {/* Technical Skills */}
        <div className="mb-12 sm:mb-14 md:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8 text-center">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {technicalSkills.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg"
              >
                <h4 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                  {category.category}
                </h4>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                    >
                      <span className="text-2xl text-blue-600 dark:text-blue-400">
                        {skill.icon}
                      </span>
                      <span className="font-medium">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 p-8 rounded-xl shadow-2xl mb-16"
        >
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            AI & Machine Learning Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Google Gemini', 'MCP', 'RAG', 'Prompt Engineering', 'LLM APIs'].map(
              (tool, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium"
                >
                  {tool}
                </motion.span>
              )
            )}
          </div>
        </motion.div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-3 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <span className="text-4xl text-blue-600 dark:text-blue-400">
                  {skill.icon}
                </span>
                <span className="text-center font-medium text-gray-700 dark:text-gray-300">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;