/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
          <span className="text-emerald-400">&lt;</span>
          <span>{PERSONAL_INFO.shortName}</span>
          <span className="text-emerald-400">/&gt;</span>
        </div>
        
        <p className="text-white/40 text-sm flex items-center gap-2">
          Designed & Built with <Heart className="w-4 h-4 text-emerald-400 fill-emerald-400" /> by {PERSONAL_INFO.name}
        </p>

        <div className="text-white/40 text-sm">
          © {new Date().getFullYear()} All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
