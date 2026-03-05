/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight, Globe, Smartphone, Layout, Database } from 'lucide-react';
import { PROJECTS } from '../constants';

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Determine grid span based on index for bento effect
  const gridSpan = index === 0 ? 'md:col-span-2 md:row-span-2' : 
                   index === 1 ? 'md:col-span-1 md:row-span-2' :
                   index === 2 ? 'md:col-span-1 md:row-span-1' :
                   'md:col-span-2 md:row-span-1';

  const Icon = index === 0 ? Globe : index === 1 ? Smartphone : index === 2 ? Database : Layout;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative group ${gridSpan}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="absolute inset-0 noise-bg rounded-3xl" />
      
      <div className="relative h-full w-full glass-card overflow-hidden flex flex-col p-6 border-white/10 bg-[#0a0a0a]/40 backdrop-blur-xl group-hover:bg-white/[0.08] transition-colors duration-500">
        {/* Border Beam */}
        <div className="border-beam opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Image Background (Subtle) */}
        <div className="absolute inset-0 -z-10 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between relative z-10" style={{ transform: "translateZ(50px)" }}>
          <div className="flex justify-between items-start">
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20"
            >
              <Icon className="w-6 h-6 text-emerald-400" />
            </motion.div>
            <div className="flex gap-2">
              {project.tags.slice(0, 2).map((tag: string) => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-display font-bold tracking-tight mb-2 group-hover:text-emerald-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-white/50 line-clamp-2 mb-6">
              {project.description}
            </p>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300"
            >
              View Project
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
              Featured <span className="text-gradient">Creations</span>
            </h3>
          </div>
          <p className="text-white/40 max-w-md text-lg">
            A selection of my recent works, ranging from complex full-stack systems to high-end creative websites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
