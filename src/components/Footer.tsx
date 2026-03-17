import React from 'react';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-100 dark:bg-zinc-950 py-12 px-6 border-t border-zinc-200 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#" className="flex items-center gap-2 text-xl font-display font-bold">
            <Code2 className="text-emerald-500" />
            <span className="gradient-text">AM.</span>
          </a>
          <p className="text-sm text-zinc-500 text-center md:text-left">
            Building scalable web applications and cloud-powered solutions.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            <a href="https://github.com/spark2002" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-emerald-500 transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/abhishekmunde/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-emerald-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:mundeabhishek0709@gmail.com" className="text-zinc-500 hover:text-emerald-500 transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-60">
            <a href="#about" className="hover:text-emerald-500 transition-colors">About</a>
            <a href="#projects" className="hover:text-emerald-500 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a>
          </div>
        </div>

        <div className="text-xs text-zinc-500 text-center md:text-right">
          <p>© {currentYear} Abhishek Munde. All rights reserved.</p>
          <p className="mt-1">Designed & Built with ❤️ in Pune.</p>
        </div>
      </div>
    </footer>
  );
};
