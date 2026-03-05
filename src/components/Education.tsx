/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { EDUCATION } from '../constants';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4">My Journey</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">Education</h3>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <h4 className="text-2xl font-bold">{edu.degree}</h4>
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold bg-emerald-500/10 px-3 py-1 rounded-full">
                    <Calendar className="w-4 h-4" />
                    {edu.period}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-white/60 text-sm font-medium mb-4">
                  <MapPin className="w-4 h-4" />
                  {edu.institution}
                </div>
                <p className="text-white/50 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
