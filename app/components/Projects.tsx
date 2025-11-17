'use client';

import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import { link } from 'fs';

const Projects = () => {
  const projects = [
    {
      title: 'Community-Based Second-Hand Products Selling',
      description:
        'Full-stack marketplace web application built with Next.js featuring comprehensive SQL schema design, planned Stripe payment integration, and professional UX/UI design created in Figma. Enables users to buy and sell second-hand products within their community.',
      technologies: ['Next.js', 'SQL', 'Stripe', 'Figma', 'TypeScript'],
      year: '2025',
      link: '',
      github: '',
      link_Image: '/mfu-2nd.png',
    },
    {
      title: 'IoT LED Fan Control System',
      description:
        'Smart home IoT solution utilizing MQTT architecture with HiveMQ Cloud broker. ESP32 microcontroller acts as a subscriber to control LED and fan devices, integrated with Node.js REST API backend and responsive frontend interface for remote device management.',
      technologies: ['ESP32', 'MQTT', 'Node.js', 'HiveMQ', 'C++'],
      year: '2023',
      link: '',
      github: 'https://github.com/Chaloemsak1010/IoT_LED_Fan_Control',
      link_Image: '/imageESP32.jpg',
    },
    {
      title: 'Asset Borrowing System',
      description:
        'Cross-platform mobile application developed with Flutter for managing organizational asset lending. Features JWT-based authentication, role-based access control (RBAC), and comprehensive database design. Backend powered by Node.js with Express for secure API endpoints.',
      technologies: ['Flutter', 'Dart', 'Node.js', 'JWT', 'MySQL'],
      year: '2024',
      link: '',
      github: 'https://github.com/Chaloemsak1010/Asset_Borrowing_System',
      link_Image: '/mobile.png',
    },
    {
      title: 'Vampire Dating Bio Generator',
      description:
        'AI-powered web application that generates creative vampire-themed dating profiles using Google Gemini 2.5 Flash API. Built with Next.js and styled with Tailwind CSS, deployed on Vercel for optimal performance and seamless user experience.',
      technologies: ['Next.js', 'Tailwind', 'Google Gemini', 'Vercel', 'AI'],
      year: '2025',
      link: 'https://vampire-bio-with-ai.vercel.app/',
      github: 'https://github.com/Chaloemsak1010/vampire-bio-with-ai',
      link_Image: '/vampire.png',
    },
    {
      title: 'Freelance Web Development',
      description:
        'Professional web development services for various clients including SJS Canopy, a 4x4 SUV hardtop exporter. Delivered custom responsive websites with modern design, optimized performance, and tailored functionality to meet specific business requirements.',
      technologies: ['Next.js', 'React', 'Tailwind', 'Responsive Design'],
      year: '2025',
      link: 'https://sjs-three.vercel.app/',
      github: 'https://github.com/Chaloemsak1010/sjs',
      link_Image: '/sjs.png',
    },
  ];

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Featured Projects"
          subtitle="A showcase of my recent work and accomplishments"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;