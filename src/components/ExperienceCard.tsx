import React from 'react';
import { motion } from 'framer-motion';
import { ExperienceType } from '../data/experience';

interface ExperienceCardProps {
  experience: ExperienceType;
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, index }) => {
  return (
    <motion.div
      className="group flex flex-col md:flex-row items-start gap-6 p-8 rounded-xl bg-card border border-border/40 hover:border-accent/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Subtle overlay gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="shrink-0 relative z-10">
        <div className="w-20 h-20 rounded-md bg-white flex items-center justify-center overflow-hidden">
          <img
            src={experience.companyLogo}
            alt={`${experience.company} logo`}
            className="w-full h-full object-contain p-2"
          />
        </div>
      </div>

      <div className="flex-1 relative z-10 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">{experience.role}</h3>
          <span className="text-sm font-medium text-muted-foreground bg-secondary/30 px-3 py-1 rounded-full">{experience.period}</span>
        </div>

        <p className="text-accent font-medium mb-2">{experience.company}</p>
        <p className="text-muted-foreground mb-4 whitespace-pre-line">{experience.description}</p>

        <div className="flex flex-wrap gap-2 mt-2">
          {experience.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground group-hover:text-foreground group-hover:bg-accent/10 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;