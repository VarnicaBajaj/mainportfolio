import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const FILTER_OPTIONS = ['All Projects', 'AI & Data Products', 'Enterprise & SaaS', '0→1 Product Launches', 'Growth & Scaling'];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  useEffect(() => {
    document.title = 'Projects | Varnica Bajaj | Product & Project Manager';
  }, []);

  const filteredProjects = activeFilter === 'All Projects'
    ? projects
    : projects.filter(p => p.filterTags?.includes(activeFilter));

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <SectionHeading
          title="My Work"
          subtitle="Real projects I owned end to end. AI bots, enterprise SaaS, compliance systems. Each one has a story."
        />

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === filter
                ? 'bg-accent text-accent-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
