'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  year: string;
  link_Image?: string;   // <-- UPDATED NAME
  link?: string;
  github?: string;
  index: number;
}

const ProjectCard = ({
  title,
  description,
  technologies,
  year,
  link_Image,
  link,
  github,
  index,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
    >
      {/* Responsive Image */}
      <div className="relative w-full h-36 sm:h-48 md:h-56 overflow-hidden">
        {link_Image ? (
          <Image
            src={link_Image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw,
                   (max-width: 1024px) 50vw,
                   33vw"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white text-5xl sm:text-6xl font-bold opacity-20">
              {title
                .split(' ')
                .map(w => w[0])
                .join('')
                .slice(0, 2)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white pr-2">
            {title}
          </h3>
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
            {year}
          </span>
        </div>

        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
            >
              <FaExternalLinkAlt />
              <span>View Project</span>
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-medium"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
