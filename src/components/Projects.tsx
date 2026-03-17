import React from 'react';
import { Section } from './Section';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: "CodeConnect",
    tech: ["React", "Node.js", "MongoDB", "JWT", "Railway", "Vercel"],
    description: "A MERN-based developer networking platform where developers can create profiles, share posts, and connect with other developers.",
    features: [
      "JWT authentication & Protected routes",
      "10+ REST APIs",
      "Scalable backend architecture",
      "MongoDB schema optimization"
    ],
    image: "https://picsum.photos/seed/codeconnect/800/500",
    github: "https://github.com/spark2002/codeconnect",
    demo: "https://github.com/spark2002/codeconnect",
    caseStudy: "/projects/codeconnect"
  },
  {
    title: "Serverless Customer Support Bot",
    tech: ["AWS Lambda", "Amazon Lex", "DynamoDB", "S3", "Amazon Connect"],
    description: "Serverless chatbot system designed to automate customer support using conversational AI.",
    features: [
      "Amazon Lex chatbot integration",
      "AWS Lambda event-driven backend",
      "DynamoDB for storing conversations",
      "S3 for chatbot logs"
    ],
    image: "https://picsum.photos/seed/chatbot/800/500",
    github: "#",
    demo: "#"
  }
];

export const Projects = () => {
  return (
    <Section id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <Layers className="text-emerald-500" />
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-500">Portfolio</span>
        </div>
        <h2 className="text-4xl font-display font-bold mb-16 text-center">Featured <span className="gradient-text">Projects</span></h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="group glass rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 transition-colors">
                      <Github className="w-5 h-5 text-white" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-2 mb-8 mt-auto">
                  {project.features.map((f, i) => (
                    <li key={i} className="text-xs flex items-center gap-2 opacity-70">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                      {f}
                    </li>
                  ))}
                </ul>
                {project.caseStudy ? (
                  <Link 
                    to={project.caseStudy}
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-500 hover:gap-3 transition-all"
                  >
                    View Case Study <ExternalLink className="w-4 h-4" />
                  </Link>
                ) : (
                  <a 
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-500 hover:gap-3 transition-all"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
