import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Lightbulb, Compass, TrendingUp, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AboutImage from '../assets/images/About.png';

const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About Me | Varnica Bajaj | Product & Project Manager';
  }, []);

  const values = [
    {
      title: 'User-Centered Approach',
      description: 'I believe in creating products that solve real user problems and deliver meaningful value.',
      icon: <Target className="text-accent" size={24} />
    },
    {
      title: 'Evidence-Driven Decisions',
      description: 'I’m driven by asking “why” and “what if,” and I rely on data and real feedback to guide every decision, ensuring that intuition is backed by facts.',
      icon: <Lightbulb className="text-accent" size={24} />
    },
    {
      title: 'Clarity in Ambiguity',
      description: "A PM and Project Manager's most important job is creating structure and direction where none exists. I build the clarity that lets teams move.",
      icon: <Compass className="text-accent" size={24} />
    },
    {
      title: 'Continuous Learning',
      description: 'I\'m passionate about staying current with technology trends and product practices.',
      icon: <TrendingUp className="text-accent" size={24} />
    },
    {
      title: 'Delivery Over Promises',
      description: 'A roadmap without delivery is just a PowerPoint. I hold myself and my teams accountable to shipping, tracking progress rigorously, and surfacing risks early.',
      icon: <ShieldCheck className="text-accent" size={24} />
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <SectionHeading
          title="About Me"
          subtitle="The background, values, and way of working behind the portfolio."
        />

        {/* Introduction Section - 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
              <p className="mb-6">
                <strong className="text-foreground">I started as a backend engineer at Infosys</strong>, building systems that processed millions of transactions. I learned how complex software gets made, tested, and scaled. But I kept getting more curious about why we were building things than about the code itself. That curiosity led me to product management, and I haven't looked back.
              </p>

              <p className="mb-6">
                What sets me apart is that I never really left engineering behind. I can read a technical spec, push back on an architecture decision, and write PRDs that devs don't need to translate. <strong className="text-foreground">I know what "technically feasible" means not from a textbook but from shipping real systems.</strong>
              </p>

              <p className="mb-6">
                At Chapter Apps and across a few startups, I've shipped products that real people use: an AI sales training platform, learning systems for enterprise clients, and complex financial orchestration bots. These aren't side projects or MVPs that never launched. They're live.
              </p>

              <p className="mb-6 text-foreground font-medium">
                I do both product and delivery. I define what gets built and I own making sure it ships. That combo, plus the engineering background and AI product experience, is what I bring to every role.
              </p>

              <p className="italic">
                Still run on coffee and roadmaps.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center lg:justify-end shrink-0"
          >
            <div className="relative max-w-md w-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-2xl transform rotate-3 blur-md transition-all duration-500 hover:rotate-6"></div>
              <div className="absolute inset-0 bg-card rounded-2xl transform -rotate-3 border border-border/50 shadow-xl transition-all duration-500 hover:-rotate-1"></div>
              <img
                src={AboutImage}
                alt="Varnica working"
                className="relative rounded-2xl shadow-2xl w-full object-cover z-10 border border-white/5"
              />
            </div>
          </motion.div>
        </div>

        {/* Core Values Section - Premium Grid */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Core Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that drive how I build products, lead teams, and deliver results.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-card rounded-xl p-8 shadow-sm border border-border/40 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {/* Subtle gradient flash on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
                    {value.icon}
                  </div>
                  <h4 className="font-bold text-xl mb-3 text-foreground group-hover:text-accent transition-colors duration-300">{value.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How I Work Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How I Work</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">From ambiguous problem to shipped product, every time.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-24">
            {[
              { step: '1', title: 'Discover', desc: 'I start with the problem, not the solution. Stakeholder interviews, user research, competitive analysis, and ruthless questioning of assumptions.' },
              { step: '2', title: 'Define', desc: 'I translate discovery into structure: PRDs, user stories, prioritised backlogs, and project charters that teams can execute from without ambiguity.' },
              { step: '3', title: 'Build', desc: 'I run sprint ceremonies, manage RAID logs, track cross-team dependencies, and stay close to the technical work to catch risks early.' },
              { step: '4', title: 'Ship', desc: 'Delivery accountability is non-negotiable. I manage stakeholder reporting, coordinate final QA, and ensure the product matches the promise.' },
              { step: '5', title: 'Iterate', desc: 'Post-launch, I track adoption data against metrics defined upfront, and bring real user feedback back into the next iteration loop.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-card p-6 rounded-xl shadow-sm border border-border/30 hover:border-accent/40 transition-colors relative group">
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-lg transform group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-3 mt-2 text-foreground group-hover:text-accent transition-colors">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Philosophy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border/30 hover:shadow-md transition-shadow">
              <div className="h-10 w-10 text-accent mb-4 opacity-80"><CheckCircle2 size={32} /></div>
              <h3 className="text-xl font-bold mb-4">Start with Why</h3>
              <p className="text-muted-foreground leading-relaxed">
                Understanding the user problem and the business goal before defining a single feature. Every PRD I write starts here, with a clear articulation of the problem worth solving.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-sm border border-border/30 hover:shadow-md transition-shadow">
              <div className="h-10 w-10 text-accent mb-4 opacity-80"><TrendingUp size={32} /></div>
              <h3 className="text-xl font-bold mb-4">Iterate & Learn</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ship something real, learn from real users, and iterate with evidence. The fastest path to the right product is validated learning combined with delivery discipline.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-sm border border-border/30 hover:shadow-md transition-shadow">
              <div className="h-10 w-10 text-accent mb-4 opacity-80"><Target size={32} /></div>
              <h3 className="text-xl font-bold mb-4">Balance Stakeholders</h3>
              <p className="text-muted-foreground leading-relaxed">
                Success requires balancing user needs, business goals, and technical constraints, while maintaining transparent, proactive communication with every stakeholder.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;