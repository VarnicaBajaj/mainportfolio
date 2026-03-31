import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, FileText } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
  useEffect(() => {
    document.title = 'Contact | Varnica Bajaj | Product & Project Manager';
  }, []);

  const contactLinks = [
    {
      name: 'Email',
      icon: <Mail size={24} />,
      href: 'mailto:varnicabajaj24@gmail.com',
      label: 'varnicabajaj24@gmail.com'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin size={24} />,
      href: 'https://www.linkedin.com/in/varnica-bajaj/',
      label: 'linkedin.com/in/varnica-bajaj/'
    },
    {
      name: 'Resume',
      icon: <FileText size={24} />,
      href: '/VarnicaBajaj-Resume.pdf',
      label: 'View Resume'
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <SectionHeading
          title="Get in Touch"
          subtitle="Building something that needs both product sense and someone who actually ships? I'd love to hear about it."
        />

        {/* Professional Summary Intro */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-card p-8 rounded-lg shadow-sm border-l-4 border-accent max-w-3xl">
            <h3 className="text-2xl font-bold mb-3">Let's Build Something Great</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am actively exploring new opportunities where I can drive product strategy and lead complex technical deliveries. Whether you need an experienced PM to define a 0→1 AI/SaaS vision, or a technical leader to rescue a stalling enterprise rollout, I'd love to chat.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="text-lg mb-8">
              Feel free to reach out if you're looking for a product manager, have a question, or just want to connect.
            </p>

            <div className="space-y-6">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center group p-4 rounded-lg hover:bg-secondary transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <span className="mr-4 text-accent">{link.icon}</span>
                  <div>
                    <p className="font-medium">{link.name}</p>
                    <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                      {link.label}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-12">
              <div className="bg-card p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2 text-foreground">Location & Availability</h3>
                <p className="text-muted-foreground">
                  Open to work anywhere. Ready to own both the product vision and the delivery execution from day one.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
