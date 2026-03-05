/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { User, Code, Rocket, Brain } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Code, label: 'Projects Built', value: '15+' },
    { icon: Brain, label: 'Tech Stack', value: '20+' },
    { icon: Rocket, label: 'Experience', value: '2+ Yrs' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 p-4">
              <img
                src="https://i.postimg.cc/fT9hjDvk/1772599379684-2.jpg"
                alt="Devesh Awasthi"
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 space-y-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="glass-card p-4 flex items-center gap-4 shadow-2xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{stat.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-8">
              Full-Stack Developer & <span className="text-gradient">Problem Solver</span>
            </h3>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                I'm Devesh Awasthi — a passionate full-stack developer currently pursuing my higher education in Mathematics, Science with computer applications at Maharana Pratap School Shivpuri.
              </p>
              <p>
                I specialize in building performant web and mobile applications using modern technologies like React, Flutter, and Node.js. My approach combines technical precision with a deep focus on user experience.
              </p>
              <p>
                Whether it's a complex delivery system or a premium school website, I thrive on turning challenging ideas into reality.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#050505] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Client" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-white/40">
                Trusted by <span className="text-white font-bold">5+</span> happy clients
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
