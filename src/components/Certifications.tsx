import React from 'react';
import { Section } from './Section';
import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    image: "https://picsum.photos/seed/aws/200/200",
    link: "#"
  },
  {
    title: "Front End Development Libraries",
    issuer: "freeCodeCamp (300+ hours)",
    image: "https://picsum.photos/seed/fcc/200/200",
    link: "#"
  }
];

export const Certifications = () => {
  return (
    <Section id="certifications" className="bg-zinc-100/50 dark:bg-zinc-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <Award className="text-emerald-500" />
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-500">Recognition</span>
        </div>
        <h2 className="text-4xl font-display font-bold mb-16 text-center">Certifications & <span className="gradient-text">Badges</span></h2>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, idx) => (
            <div key={idx} className="glass p-6 rounded-3xl flex items-center gap-6 group hover:border-emerald-500/50 transition-all">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1 group-hover:text-emerald-500 transition-colors">{cert.title}</h3>
                <p className="text-sm text-zinc-500 mb-4">{cert.issuer}</p>
                <a 
                  href={cert.link} 
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
                >
                  Verify <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
