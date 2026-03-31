import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Computer, Download } from 'lucide-react';
import { Button, LinkButton } from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import ExperienceCard from '../components/ExperienceCard';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import MyProfilePic from '../assets/images/ProfilePic.png';
import PMImage from '../assets/images/PMImage.png';
import SkillsCarousel from '../components/SkillsCarousel';
import MixpanelImg from '../assets/images/Mixpanel.jpg';
import ExcelImg from '../assets/images/Excel.png'; // adjust extension if needed
import AWSImg from '../assets/images/AWS.webp';     // adjust extension if needed
import PPTImg from '../assets/images/PPT.png';     // adjust extension if needed

const Home: React.FC = () => {
  useEffect(() => {
    document.title = 'Varnica Bajaj | Product & Project Manager | AI, SaaS & Enterprise';
  }, []);

  const skillCategories = [
    {
      title: "Product Management Core",
      skills: [
        "User Journey Mapping",
        "Feature Prioritization",
        "MVP Development",
        "Customer Empathy",
        "Problem Solving",
        "Market Research",
        "Requirement Gathering",
        "SDLC Understanding",
        "PRD Writing & Documentation",
        "Acceptance Criteria Definition",
        "Backlog Grooming & Refinement",
        "User Story Mapping",
        "Product Discovery & Validation",
        "Competitive Analysis",
        "AI/ML Product Requirements Definition",
        "Conversational AI & Chatbot Product Design",
        "Generative AI (GenAI) Product Strategy",
        "RAG System Product Ownership"
      ]
    },
    {
      title: "AI Product & Technical Specification",
      skills: [
        "AI/ML Product Requirements Definition",
        "Conversational AI & Chatbot Product Design",
        "Generative AI (GenAI) Product Strategy",
        "RAG System Product Ownership",
        "Prompt Engineering Fundamentals",
        "Computer Vision Use Case Scoping",
        "NLP Feature Specification"
      ]
    },
    {
      title: "Agile, Delivery & Project Management",
      skills: [
        "Agile Methodology",
        "Sprint Execution",
        "Scope Documentation",
        "Defect Management",
        "Cross-Team Collaboration",
        "Stakeholder Engagement",
        "Project Roadmapping",
        "Delivery Ownership",
        "Risk Identification & Mitigation Planning",
        "Project Charter & Scope Definition",
        "Resource Planning & Allocation",
        "Milestone Planning & Tracking",
        "Change Request Management",
        "RAID Log Management (Risks, Actions, Issues, Decisions)",
        "Dependency Mapping & Resolution",
        "Status Reporting & Executive Dashboards",
        "Sprint Planning & Facilitation",
        "Definition of Done (DoD) & Acceptance Criteria",
        "Release Planning & Dependency Management",
        "Product Backlog Ownership",
        "Sprint Review & Retrospective Facilitation",
        "Escalation Management"
      ]
    },
    {
      title: "User Experience & Design",
      skills: [
        "Visual Communication",
        "Dashboard Designing",
        "UX Designing",
        "Customer Interviews",
        "Interactive Prototyping",
        "Information Architecture",
        "Usability Testing & Analysis",
        "Persona Development & User Research Synthesis",
        "Design Thinking Facilitation",
        "Wireframing & Low-Fidelity Prototyping"
      ]
    },
    {
      title: "Leadership & Collaboration",
      skills: [
        "Team Leadership",
        "Conflict Resolution",
        "Public Speaking",
        "Time Management",
        "Communication Skills",
        "Meticulous Organization",
        "Collaboration & Empathy",
        "Executive Stakeholder Communication",
        "Cross-functional Team Leadership",
        "Workshop Facilitation",
        "Roadmap Presentation to Leadership",
        "Ambiguity Navigation",
        "Data-Driven Decision Making",
        "Delivery Accountability"
      ]
    }
  ];

  return (
    <div className="pt-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/10 py-12 sm:py-20">
        <div className="mesh-gradient"></div>
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
            <motion.div
              className="w-full lg:w-7/12 xl:w-3/5 z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-left mb-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
                  Hi, I'm <span className="text-accent">Varnica</span>
                </h1>
                <h2 className="text-xl sm:text-2xl font-medium text-muted-foreground">
                  Product & Project Manager. Engineer by Training. AI-Driven Deliverer by Choice.
                </h2>
              </div>

              <div className="space-y-5 text-base sm:text-lg text-foreground/90 leading-relaxed mb-8">
                <p className="max-w-3xl font-semibold text-lg sm:text-xl border-l-4 border-accent pl-4 py-1">
                  From PRD to production, roadmap to release, I define what gets built and own how it ships. Making sure it lands is non-negotiable for me.
                </p>

                <p className="max-w-3xl">
                  Hi, I'm Varnica. I'm a Product & Project Manager with an engineering background and a track record of shipping AI-powered and SaaS products that real users actually use. I do both product and project work because I believe defining what gets built isn't enough; someone has to own making sure it ships. I'm that person. I can write the PRD in the morning, run the sprint at noon, and present the roadmap to leadership by evening.
                </p>

                <ul className="list-disc pl-5 space-y-2 max-w-3xl text-sm sm:text-base text-muted-foreground marker:text-accent">
                  <li>Shipped 8+ products end-to-end across EdTech, AgriTech, FinTech, E-commerce, and Enterprise, from discovery and PRD through sprint execution to production launch</li>
                  <li>Owned AI product requirements for ML, NLP, and computer vision systems, writing specs that data scientists and engineers could build directly from without back-and-forth clarification</li>
                  <li>Managed full project delivery across 3-4 concurrent workstreams, owning timelines, risk mitigation, dependency tracking, stakeholder reporting, and on-time launch simultaneously</li>
                  <li>Maintained backlogs, authored PRDs and acceptance criteria, and ran sprint ceremonies as the primary interface between business stakeholders and development teams</li>
                  <li>Built 5+ products from 0→1, defining user stories, MVP scope, and roadmaps in ambiguous, fast-moving startup and enterprise environments with no existing blueprint</li>
                  <li>Collaborated with global brands including Adidas and Wella Professionals, translating compliance, marketing, and business requirements into shippable technical specifications</li>
                  <li>Bridged the gap between data science, engineering, design, QA, and business, as the PM and delivery owner who understands what the model does, why it matters, and how to ship it</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton to="/projects" size="lg" className="shadow-md hover:shadow-lg transition-all">
                  View My Work <ArrowRight className="ml-2" size={18} />
                </LinkButton>
                <Button
                  variant="outline"
                  size="lg"
                  className="hover:bg-accent/5 backdrop-blur-sm"
                  onClick={() => window.open('/VarnicaBajaj-Resume.pdf', '_blank')}
                >
                  Resume <Download className="ml-2" size={18} />
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="w-full lg:w-5/12 xl:w-2/5 flex justify-center lg:justify-end z-10"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative w-full max-w-[28rem] sm:max-w-[32rem] lg:max-w-[36rem] xl:max-w-[40rem] mx-auto lg:mx-0 group">
                <div className="absolute inset-0 bg-accent/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-all duration-500 ease-out"></div>
                <div className="absolute inset-0 bg-primary/10 rounded-2xl transform -rotate-2 group-hover:-rotate-4 transition-all duration-500 ease-out"></div>
                <img
                  src={MyProfilePic}
                  alt="Varnica - Product Manager"
                  className="relative rounded-2xl shadow-2xl w-full object-cover z-10 transform group-hover:-translate-y-2 group-hover:scale-[1.02] transition-all duration-500 ease-out border-4 border-background/50"
                  onContextMenu={(e) => e.preventDefault()}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product + Project. Both. Fully. */}
      <section className="py-20 bg-secondary/20 relative">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-8">Product + Project. Both. Fully.</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-muted-foreground">
            <p>Most folks pick one lane: product or project. I do both, and it's intentional.</p>
            <p>As a Product Manager, I own the "what and why": user research, product vision, PRD authoring, feature prioritisation, roadmap planning, and the decisions that shape what users experience.</p>
            <p>As a Project Manager, I own the "how and when": timelines, cross-team dependencies, risk mitigation, RAID logs, stakeholder reporting, and the delivery discipline that turns a roadmap into a released product.</p>
            <p>In every role I've taken, I've done both. Products don't ship themselves, and projects without product thinking often ship the wrong things. I like owning both sides.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h4 className="text-3xl font-bold text-accent mb-2">8+</h4>
              <p className="text-muted-foreground">Products Shipped End-to-End</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h4 className="text-3xl font-bold text-accent mb-2">5+</h4>
              <p className="text-muted-foreground">AI Products Owned</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h4 className="text-3xl font-bold text-accent mb-2">12+</h4>
              <p className="text-muted-foreground">Global Markets Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Track Record */}
      <section className="py-8 bg-secondary/20">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-2">Delivery Track Record</h2>
          <p className="text-center text-muted-foreground mb-12">Not just plans. What actually shipped.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-accent mb-2">3–4</div>
              <h4 className="font-bold mb-2">Concurrent Workstreams</h4>
              <p className="text-sm text-muted-foreground">Average active product and project workstreams managed simultaneously at any given time, each with independent stakeholders, timelines, and delivery teams</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-accent mb-2">10+</div>
              <h4 className="font-bold mb-2">Cross-Functional Teams</h4>
              <p className="text-sm text-muted-foreground">Engineering, design, QA, data science, compliance, legal, marketing, and business teams coordinated across all projects</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-accent mb-2">6</div>
              <h4 className="font-bold mb-2">Industries Delivered</h4>
              <p className="text-sm text-muted-foreground">EdTech, AgriTech, FinTech, E-commerce, Enterprise SaaS, and HR Tech, adapting product and delivery approach to each domain's unique constraints</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-8 bg-background">
        <div className="container-custom">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Core Competencies
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300">
              Engineering depth meets product strategy and delivery discipline, built to define, ship, and scale products that matter.
            </p>
          </div>

          <SkillsCarousel categories={skillCategories} />

          <div className="mt-10 text-center">
            <h3 className="text-2xl font-bold mb-6">Technical Fluency</h3>
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4 text-center">Product & Project Tools</h4>
              <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                {/* Product & Project Tools */}
                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" alt="Jira" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Jira</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg" alt="Confluence" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Confluence</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Figma</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg" alt="Notion" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Notion</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src={MixpanelImg} alt="Mixpanel" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Mixpanel</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" alt="Slack" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Slack</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg" alt="Trello" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Trello</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/miro/miro-original.svg" alt="Miro" className="w-12 h-12 mb-2" onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'; }} />
                  <span className="text-sm font-medium">Miro</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/asana/asana-original.svg" alt="Asana" className="w-12 h-12 mb-2" onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg'; }} />
                  <span className="text-sm font-medium">Asana</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg" alt="Google Analytics" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Google Analytics</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg" alt="Power BI" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Power BI</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" alt="Postman" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Postman</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" alt="Canva" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Canva</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src={ExcelImg} alt="Excel" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Excel</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src={PPTImg} alt="PowerPoint" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">PowerPoint</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google Workspace" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Google Workspace</span>
                </div>

              </div>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-2 text-center">Technical Stack Exposure</h4>
              <p className="text-sm text-muted-foreground mb-4 max-w-2xl mx-auto">Built on hands-on engineering experience. I speak the same language as dev teams.</p>
              <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                {/* Technical Stack Exposure */}
                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Java</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="Spring Boot" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Spring Boot</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="SQL" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">SQL</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" alt="REST APIs" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">REST APIs</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src={AWSImg} alt="AWS" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">AWS</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Git</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" alt="Jenkins" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Jenkins</span>
                </div>

                <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Microservices" className="w-12 h-12 mb-2" />
                  <span className="text-sm font-medium">Microservices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-8">
        <div className="container-custom">
          <SectionHeading
            title="Featured Work"
            subtitle="A few of the projects I'm proudest of. Each one tested different parts of my PM and delivery skills."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl professional-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <Link to={`/projects/${project.id}`} className="relative overflow-hidden h-48 block">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none" />
                </Link>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="mb-2 text-lg font-bold line-clamp-2">
                    <Link to={`/projects/${project.id}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{project.shortDescription}</p>

                  <div className="mt-auto flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              Every project taught me something. Happy to walk through the details.
            </p>
            <LinkButton to="/projects" variant="outline">
              View All Projects <ArrowRight className="ml-2" size={18} />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* How I Work Section */}
      <section className="py-8 bg-secondary/20">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-2">How I Work</h2>
          <p className="text-center text-muted-foreground mb-12">How I go from messy problem to shipped product.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-accent">1. Discover</h3>
              <p className="text-sm text-muted-foreground">I start with the problem, not the solution. Stakeholder interviews, user research, competitive analysis, and ruthless questioning of assumptions, before a single feature is defined or a single sprint is planned.</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-accent">2. Define</h3>
              <p className="text-sm text-muted-foreground">I translate discovery into structure: PRDs, user stories, acceptance criteria, prioritised backlogs, roadmaps, and project charters that engineering teams can execute from without constant clarification loops.</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-accent">3. Build & Deliver</h3>
              <p className="text-sm text-muted-foreground">I run sprint ceremonies, manage the RAID log, unblock teams, track cross-team dependencies, make real-time prioritisation calls, and stay close enough to the technical work to catch risks before they delay the release, not after.</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-accent">4. Ship</h3>
              <p className="text-sm text-muted-foreground">Delivery accountability is non-negotiable. I manage stakeholder reporting, escalate risks proactively, coordinate final QA and launch logistics, and ensure the product that ships matches the product that was promised.</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-accent">5. Measure & Iterate</h3>
              <p className="text-sm text-muted-foreground">Post-launch, I define success metrics upfront, track adoption and outcome data, and bring user feedback back into the next iteration, closing the loop between what we shipped and what users actually needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Preview Section */}
      <section className="py-8">
        <div className="container-custom">
          <SectionHeading
            title="Professional Journey"
            subtitle="From writing code to writing PRDs. A path I'm glad I took."
          />

          <div className="space-y-6">
            {experiences.slice(0, 2).map((experience, index) => (
              <ExperienceCard key={experience.id} experience={experience} index={index} />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <LinkButton to="/experience" variant="outline">
              View Complete Experience <ArrowRight className="ml-2" size={18} />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <div className="w-full overflow-hidden" style={{ maxHeight: '600px' }}>
        <img
          src={PMImage}
          alt="Project Management Illustration"
          className="w-[75%] h-auto mx-auto block"
          style={{ maxHeight: '600px' }}
        />
      </div>

      {/* CTA Section */}
      <section className="py-10 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Let's Create Something Amazing Together</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm always up for a conversation about new opportunities, hard problems, or ambitious ideas. If you're building something that needs both product sense and delivery discipline, I'd love to hear from you.
            </p>
            <LinkButton to="/contact" size="lg">
              Let's Get in Touch <ArrowRight className="ml-2" size={18} />
            </LinkButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
