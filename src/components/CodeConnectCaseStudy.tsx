import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Github, 
  ExternalLink, 
  ArrowLeft, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Globe,
  CheckCircle2,
  Code2
} from 'lucide-react';
import { Section } from './Section';

const CodeConnectCaseStudy = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const techStack = [
    "React", "Node.js", "MongoDB", "JWT", "Railway", "Vercel"
  ];

  const features = [
    "JWT authentication",
    "Protected routes",
    "10+ REST APIs",
    "Profile management",
    "Post sharing",
    "Scalable backend architecture",
    "MongoDB schema optimization"
  ];

  const architecture = [
    { title: "Frontend", tech: "React.js", desc: "Handles UI, authentication, and API integration.", icon: <Globe className="w-5 h-5" /> },
    { title: "Backend", tech: "Node.js + Express", desc: "API routing, business logic, and middleware.", icon: <Cpu className="w-5 h-5" /> },
    { title: "Database", tech: "MongoDB", desc: "Stores profiles, posts, and activity data.", icon: <Database className="w-5 h-5" /> },
    { title: "Auth", tech: "JWT", desc: "Secure token-based session management.", icon: <ShieldCheck className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-8">
        <nav className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <Link to="/" className="hover:text-emerald-500 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/#projects" className="hover:text-emerald-500 transition-colors">Projects</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-900 dark:text-zinc-100 font-medium">CodeConnect</span>
        </nav>
      </div>

      {/* Hero Section */}
      <Section className="pt-0">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-emerald-500 font-bold mb-8 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Link>
            
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                    <Code2 className="w-8 h-8" />
                  </div>
                  <h1 className="text-5xl md:text-7xl font-display font-bold">CodeConnect</h1>
                </div>
                <p className="text-2xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
                  MERN-based developer networking platform designed to help developers showcase their work and connect.
                </p>
                <div className="flex flex-wrap gap-3">
                  {techStack.map((tech, i) => (
                    <span key={i} className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-xl text-sm font-bold uppercase tracking-widest">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/3 w-full">
                <div className="glass p-8 rounded-[2.5rem] border-emerald-500/20">
                  <h3 className="text-xl font-bold mb-6">Project Links</h3>
                  <div className="space-y-4">
                    <a 
                      href="https://github.com/spark2002/codeconnect" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-zinc-100 dark:bg-zinc-900 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all group"
                    >
                      <span className="font-bold">GitHub Repository</span>
                      <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                    <a 
                      href="#" 
                      className="flex items-center justify-between p-4 bg-zinc-100 dark:bg-zinc-900 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all group"
                    >
                      <span className="font-bold">Live Demo</span>
                      <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Project Overview */}
      <Section className="bg-zinc-100/50 dark:bg-zinc-900/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-display font-bold mb-8">Project <span className="gradient-text">Overview</span></h2>
            <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>
                CodeConnect is a MERN-based developer networking platform designed to help developers showcase their profiles, share posts, and connect with other developers in the community.
              </p>
              <p>
                The platform enables users to create developer profiles, publish posts, and explore other developers’ work, providing a centralized environment for collaboration and networking.
              </p>
              <p>
                The system was built using the MERN stack (MongoDB, Express.js, React.js, Node.js) and deployed using modern cloud hosting platforms to ensure scalability and performance.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold mb-8">Key <span className="gradient-text">Features</span></h2>
            <div className="grid sm:grid-cols-1 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-4 glass rounded-2xl">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* System Architecture */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">System <span className="gradient-text">Architecture</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {architecture.map((item, i) => (
              <div key={i} className="glass p-8 rounded-[2rem] hover:border-emerald-500/50 transition-colors">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl mb-6 w-fit">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <div className="text-emerald-500 text-sm font-bold mb-4">{item.tech}</div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Challenges & Solutions */}
      <Section className="bg-zinc-100/50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Challenges & <span className="gradient-text">Solutions</span></h2>
          <div className="space-y-12">
            <div className="glass p-10 rounded-[2.5rem]">
              <h3 className="text-2xl font-bold mb-4">Authentication Security</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                One of the major challenges was ensuring secure user authentication and protecting sensitive routes from unauthorized access.
              </p>
              <div className="p-6 bg-emerald-500/5 border-l-4 border-emerald-500 rounded-r-2xl">
                <span className="font-bold text-emerald-500 block mb-2">Solution:</span>
                Implemented JWT-based authentication with middleware protection to ensure only authenticated users can access protected routes.
              </div>
            </div>

            <div className="glass p-10 rounded-[2.5rem]">
              <h3 className="text-2xl font-bold mb-4">Scalable API Structure</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                Maintaining a clean and scalable backend architecture was important as the number of features grew.
              </p>
              <div className="p-6 bg-emerald-500/5 border-l-4 border-emerald-500 rounded-r-2xl">
                <span className="font-bold text-emerald-500 block mb-2">Solution:</span>
                Used modular controllers, Express middleware, and structured route management to make the backend easier to maintain and extend.
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What I Learned */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold mb-8">What I <span className="gradient-text">Learned</span></h2>
          <div className="glass p-12 rounded-[3rem] text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p className="mb-6">
              This project significantly improved my understanding of full-stack application architecture and the intricacies of the MERN stack.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 text-left mt-12">
              {[
                "Secure authentication using JWT",
                "REST API design and development",
                "MongoDB schema optimization",
                "Cloud deployment workflows"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer CTA */}
      <Section className="pb-32">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold mb-12">Interested in the <span className="gradient-text">Code?</span></h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://github.com/spark2002/codeconnect" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-bold text-lg hover:scale-105 transition-transform"
            >
              <Github className="w-6 h-6" /> GitHub Repository
            </a>
            <a 
              href="#" 
              className="flex items-center gap-3 px-10 py-5 bg-emerald-500 text-white rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-emerald-500/20"
            >
              <ExternalLink className="w-6 h-6" /> Live Demo
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default CodeConnectCaseStudy;
