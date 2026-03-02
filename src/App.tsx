/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { Species } from './components/Species';
import { Features } from './components/Features';
import { Stats } from './components/Stats';
import { FAQ } from './components/FAQ';
import { ProgressBar } from './components/ProgressBar';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 pb-24">
      <ProgressBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8 space-y-4 md:space-y-8">
        <Hero />
        <Species />
        <Features />
        <Stats />
        <FAQ />
      </div>
    </div>
  );
}
