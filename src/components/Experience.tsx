import React from 'react';
import { Section } from './Section';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    company: "FinAnalyz",
    role: "Web Developer",
    duration: "April 2024 – Present",
    location: "Remote",
    contributions: [
      "Built chatbot automation workflows using WhatsApp Business APIs.",
      "Integrated multiple APIs to create scalable chat-based customer journeys.",
      "Maintained and optimized WordPress websites.",
      "Implemented SMTP pipelines and custom forms.",
      "Integrated Google Analytics and Looker Studio dashboards.",
      "Collaborated with clients to implement technical solutions."
    ]
  }
];

export const Experience = () => {
  return (
    <Section id="experience" className="bg-zinc-100/50 dark:bg-zinc-900/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <Briefcase className="text-emerald-500" />
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-500">Experience</span>
        </div>
        <h2 className="text-4xl font-display font-bold mb-16 text-center">Professional <span className="gradient-text">Journey</span></h2>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 border-l-2 border-emerald-500/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
              
              <div className="glass p-8 rounded-3xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-emerald-500 font-semibold">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-500">
                    <Calendar className="w-4 h-4" />
                    {exp.duration}
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.contributions.map((item, i) => (
                    <li key={i} className="flex gap-3 text-zinc-600 dark:text-zinc-400">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
