import React from 'react';
import { Section } from './Section';
import { Mail, Linkedin, Github, Send, Phone } from 'lucide-react';

export const Contact = () => {
  return (
    <Section id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Let's Build Something <span className="gradient-text">Awesome</span></h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
              I'm currently open to new opportunities and collaborations. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <a href="mailto:mundeabhishek0709@gmail.com" className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-emerald-500/5 transition-colors group">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest opacity-60">Email Me</p>
                  <p className="font-medium">mundeabhishek0709@gmail.com</p>
                </div>
              </a>

              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/abhishekmunde/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center gap-4 p-4 glass rounded-2xl hover:bg-blue-500/5 transition-colors group">
                  <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a href="https://github.com/spark2002" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center gap-4 p-4 glass rounded-2xl hover:bg-zinc-800/5 transition-colors group">
                  <div className="p-3 bg-zinc-800/10 text-zinc-800 dark:text-zinc-200 rounded-xl group-hover:bg-zinc-800 group-hover:text-white transition-all">
                    <Github className="w-6 h-6" />
                  </div>
                  <span className="font-medium">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can I help you?"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-emerald-500 transition-all outline-none resize-none"
                ></textarea>
              </div>
              <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
};
