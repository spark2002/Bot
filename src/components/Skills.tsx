import React from 'react';
import { Section } from './Section';
import { motion } from 'motion/react';
import { 
  Layout, 
  Server, 
  Cloud, 
  Wrench, 
  LineChart,
  CheckCircle2
} from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-6 h-6" />,
    skills: ["React", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: ["Node.js", "Express", "REST APIs", "MongoDB", "SQL"]
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-6 h-6" />,
    skills: ["AWS EC2", "AWS S3", "AWS Lambda", "IAM", "Amazon Lex", "Amazon Connect", "CI/CD", "GitHub Actions"]
  },
  {
    title: "Tools",
    icon: <Wrench className="w-6 h-6" />,
    skills: ["Git", "GitHub", "Postman", "WordPress"]
  },
  {
    title: "Automation & Analytics",
    icon: <LineChart className="w-6 h-6" />,
    skills: ["WhatsApp Business API", "Workflow Automation", "Google Analytics", "Looker Studio", "SEO"]
  }
];

export const Skills = () => {
  return (
    <Section id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Technical <span className="gradient-text">Arsenal</span></h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl hover:shadow-2xl hover:shadow-emerald-500/10 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full text-xs font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
