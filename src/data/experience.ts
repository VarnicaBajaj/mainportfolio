export interface ExperienceType {
  id: string;
  company: string;
  companyLogo: string;
  role: string;
  period?: string;
  description: string;
  skills: string[];
}

import infosysLogo from '../assets/images/infosys-logo-png (1).png';

import cerebryLogo from '../assets/images/Cerebry Logo.png';
import chapterAppsLogo from '../assets/images/Logo.png';

export const experiences: ExperienceType[] = [
  {
    id: 'chapter-apps',
    company: 'Chapter Apps',
    companyLogo: chapterAppsLogo,
    role: 'Product Manager & Delivery Lead',
    period: 'Present',
    description: 'Leading end-to-end product ownership AND project delivery for 8+ AI-powered and SaaS products deployed across EdTech, AgriTech, FinTech, and E-commerce. Own the complete lifecycle, discovery, PRD authoring, roadmap planning, sprint execution, RAID log management, stakeholder reporting, QA sign-off, and production launch.\n\nKey products shipped: Multi-agent AI system for a major financial institution serving 40,000+ users across 9 Lines of Business with 6,000+ daily interactions; Enterprise AI hiring automation platform with validated unit economics of $0.17 per AI interview; AI sales training platform with Indian avatar and voice synthesis technology; WhatsApp-based crop disease detection bot for agricultural enterprise clients designed to scale to 3.5 lakh farmers; e-commerce personalisation and loyalty automation for Wella Professionals via Talon.One integration.\n\nManaging 3-4 concurrent active workstreams simultaneously across completed engagements. Regularly interface with C-level stakeholders, data scientists, ML engineers, UX designers, QA, and business teams, acting as the connective tissue between technical capability and business outcome.',
    skills: ['Product Strategy', 'User Research', 'Product Roadmapping', 'Cross-functional Leadership', 'Data-driven Decision Making', 'Agile Product Development', 'RAID Log Management', 'Delivery Ownership']
  },
  {
    id: 'infosys',
    company: 'Infosys Limited',
    companyLogo: infosysLogo,
    role: 'Senior Systems Engineer',
    //period: '2022 - 2024',
    description: 'Developed and maintained enterprise-level backend systems using Java, SpringBoot, and SQL. Collaborated with cross-functional teams to ensure timely delivery of features, focusing on quality and scalability.\n\nThis engineering foundation is what makes me a different kind of PM and Project Manager, I can read a technical spec, challenge an architecture decision, write requirements that engineers don\'t need to translate, and have real technical conversations rather than just facilitating them. The transition from engineering to product and project management was intentional: I wanted to own what gets built, not just build it.',
    skills: ['Java', 'SpringBoot', 'SQL', 'AWS', 'Agile', 'Cross-functional Collaboration', 'Feature Prioritization & Roadmapping']
  },

  {
    id: 'cerebry',
    company: 'Cerebry Pte. Ltd.',
    companyLogo: cerebryLogo,
    role: 'Associate Project Manager Intern',
    //period: 'Nov 2021 – Mar 2022',
    description: 'Owned project delivery for an AI-powered adaptive math learning platform, diagnosing chronic delivery failures, redesigning the cross-functional workflow between academic content and AI engineering teams, and implementing a delivery framework that reduced sprint turnaround time by 30% and increased AI content output by 25% per week. Managed simultaneous delivery across 3 specialist teams. Built the process infrastructure to be sustainable beyond my tenure.',
    skills: ['Project Management', 'AI/ML', 'Educational Technology', 'Timeline Management', 'User-Centric Design']
  }
];