import React from 'react';
import { Section } from './Section';
import { User, Cloud, Zap, BarChart3 } from 'lucide-react';

export const About = () => {
  const highlights = [
    { icon: <Zap className="w-5 h-5" />, text: "Full-stack developer with React & Node.js expertise." },
    { icon: <Cloud className="w-5 h-5" />, text: "AWS Certified Solutions Architect." },
    { icon: <BarChart3 className="w-5 h-5" />, text: "Specialized in automation & analytics." },
  ];

  return (
    <Section id="about" className="bg-zinc-100/50 dark:bg-zinc-900/30">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <User className="text-emerald-500" />
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-500">About Me</span>
          </div>
          <h2 className="text-4xl font-display font-bold mb-6">
            Crafting Digital Excellence with <span className="gradient-text">Modern Tech</span>
          </h2>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>
              I am a Web Developer with extensive experience in building robust full-stack applications. 
              My expertise spans across the entire development lifecycle, from designing scalable architectures 
              to deploying cloud-native systems.
            </p>
            <p>
              Skilled in React, Node.js, MongoDB, and AWS cloud services, I am passionate about 
              automation and building efficient workflows. I've successfully implemented WhatsApp Business API 
              automations and integrated advanced analytics using Google Analytics and Looker Studio.
            </p>
          </div>
          
          <div className="mt-8 grid sm:grid-cols-1 gap-4">
            {highlights.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 glass rounded-2xl">
                <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                  {item.icon}
                </div>
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden glass p-4">
            <img 
              src="/profile.png" 
              alt="Abhishek Munde" 
              className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-all duration-500"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                // Fallback to a professional placeholder if the user hasn't uploaded their photo yet
                target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop";
              }}
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-xl">
            <div className="text-3xl font-bold gradient-text">1+</div>
            <div className="text-xs uppercase tracking-widest opacity-60">Years Experience</div>
          </div>
        </div>
      </div>
    </Section>
  );
};
