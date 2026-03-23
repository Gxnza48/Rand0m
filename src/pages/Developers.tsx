import { useState } from "react"
import { Link } from "react-router-dom"

export function Developers() {
  const [activeTab, setActiveTab] = useState('react')
  
  const snippets = {
    react: `import { useRandom } from '@rand0m/react';
import { motion } from 'framer-motion';

export default function KineticHero() {
  const { sequence } = useRandom({ size: 12 });

  return (
    <motion.div animate={{
      scale: sequence.map(s => s * 1.5),
      rotate: sequence.map(s => s * 360)
    }} />
  );
}`,
    vue: `<script setup>
import { useRandom } from '@rand0m/vue';
import { ref, watchEffect } from 'vue';

const { sequence } = useRandom({ size: 12 });
const styles = ref({});

watchEffect(() => {
  styles.value = {
    transform: \`scale(\${sequence.value[0] * 1.5})\`
  };
});
</script>

<template>
  <div class="kinetic-hero" :style="styles"></div>
</template>`,
    svelte: `<script>
  import { useRandom } from '@rand0m/svelte';
  import { tweened } from 'svelte/motion';

  const { sequence } = useRandom({ size: 12 });
  
  $: scale = sequence[0] * 1.5;
  $: rotate = sequence[0] * 360;
</script>

<div class="kinetic-hero" style="transform: scale({scale}) rotate({rotate}deg)">
</div>`
  }
  return (
    <div className="w-full relative pb-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center mb-32">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline-variant/20">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">v2.4.0 Engine Live</span>
          </div>
          <h1 className="font-headline text-6xl md:text-7xl font-extrabold tracking-tighter leading-tight">
            The API of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cc97ff] to-[#699cff] italic">Randomness.</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-md leading-relaxed">
            True entropy delivered via high-performance endpoints. Designed for developers who demand mathematical precision and sub-millisecond latency.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/docs" className="kinetic-gradient px-8 py-4 rounded font-headline font-bold text-on-primary-fixed hover:-translate-y-1 active:scale-95 transition-transform flex items-center justify-center">
              View API Docs
            </Link>
            <Link to="/docs#authentication" className="bg-surface-container-highest px-8 py-4 rounded font-headline font-bold border border-outline-variant/30 hover:bg-surface-bright transition-colors hover:-translate-y-1 active:scale-95 flex items-center justify-center">
              Get API Key
            </Link>
          </div>
        </div>

        {/* Code Snippet Hero */}
        <div className="relative">
          <div className="absolute -inset-4 kinetic-gradient opacity-10 blur-3xl rounded-full"></div>
          <div className="glass-card rounded-lg overflow-hidden shadow-2xl relative">
            <div className="bg-surface-container-high px-6 py-3 flex items-center justify-between border-b border-outline-variant/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-error/40"></div>
                <div className="w-3 h-3 rounded-full bg-tertiary/40"></div>
                <div className="w-3 h-3 rounded-full bg-secondary/40"></div>
              </div>
              <span className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">Request.sh</span>
            </div>
            <div className="p-8 font-label text-sm leading-relaxed overflow-x-auto">
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">01</span>
                <code className="text-primary">fetch<span className="text-on-surface">('https://api.rand0m.io/v1/shuffle', {'{'}</span></code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">02</span>
                <code className="text-on-surface ml-4">method: <span className="text-tertiary">'POST'</span>,</code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">03</span>
                <code className="text-on-surface ml-4">headers: {'{'}</code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">04</span>
                <code className="text-on-surface ml-8"><span className="text-secondary">'Authorization'</span>: <span className="text-tertiary">'Bearer $KEY'</span></code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">05</span>
                <code className="text-on-surface ml-4">{'}'},</code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">06</span>
                <code className="text-on-surface ml-4">body: JSON.stringify({'{'} <span className="text-primary-container">items</span>: [<span className="text-tertiary-fixed">1, 2, 3</span>] {'}'})</code>
              </div>
              <div className="flex gap-4">
                <span className="text-outline-variant select-none">07</span>
                <code className="text-on-surface">{'}'})</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDK Support */}
      <section className="bg-surface-container-low py-20 border-y border-outline-variant/5">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xs">
            <h3 className="font-headline text-2xl font-bold mb-2">Native SDKs for every stack.</h3>
            <p className="text-on-surface-variant text-sm">Official libraries for seamless integration with your production environment.</p>
          </div>
          <div className="flex flex-wrap gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 glass-card rounded-full flex items-center justify-center transition-all hover:bg-surface-bright">
                <i className="devicon-nodejs-plain text-secondary text-[32px]"></i>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase">Node.js</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 glass-card rounded-full flex items-center justify-center transition-all hover:bg-surface-bright">
                <i className="devicon-python-plain text-tertiary text-[32px]"></i>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase">Python</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 glass-card rounded-full flex items-center justify-center transition-all hover:bg-surface-bright">
                <i className="devicon-rust-plain text-primary text-[32px]"></i>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase">Rust</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 glass-card rounded-full flex items-center justify-center transition-all hover:bg-surface-bright">
                <i className="devicon-go-original-wordmark text-secondary-dim text-[40px]"></i>
              </div>
              <span className="font-label text-[10px] tracking-widest uppercase">Golang</span>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Features Grid */}
      <section className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
          {[
            { title: "Cryptographic Entropy", text: "Physics-based seeding from atmospheric noise and quantum fluctuations.", icon: "psychology", color: "primary" },
            { title: "Real-time Webhooks", text: "Instantly trigger shuffles and sequence rotations via event-driven hooks.", icon: "webhook", color: "secondary" },
            { title: "99.9% Uptime", text: "Geographically distributed nodes ensure high-availability infrastructure.", icon: "speed", color: "tertiary" },
            { title: "Enterprise Security", text: "Granular JWT & Role-based access controls for mission-critical apps.", icon: "lock", color: "on-surface-variant" }
          ].map((feature, i) => (
            <div key={i} className="group p-8 rounded-lg bg-surface-container border border-outline-variant/10 hover:bg-surface-bright hover:scale-[1.02] transition-all duration-300">
              <div className={`mb-6 p-3 w-fit rounded-lg bg-${feature.color === 'on-surface-variant' ? 'white' : feature.color}/10 text-${feature.color} group-hover:bg-${feature.color === 'on-surface-variant' ? 'white' : feature.color} group-hover:text-${feature.color === 'on-surface-variant' ? 'black' : `on-${feature.color}`} transition-colors`}>
                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
              </div>
              <h4 className="font-headline text-xl font-bold mb-3 italic">{feature.title}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Integration Example */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="bg-surface-container-low rounded-lg p-1 border border-outline-variant/10 overflow-hidden">
          <div className="grid lg:grid-cols-5 h-full">
            <div className="lg:col-span-2 p-12 flex flex-col justify-center">
              <h2 className="font-headline text-4xl font-extrabold mb-6">Built for <br/>Modern UIs.</h2>
              <p className="text-on-surface-variant mb-8">randØm integrates flawlessly with Framer Motion, GSAP, and React. Create mind-bending animations powered by true probability.</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-label">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  Dynamic Keyframe Shuffling
                </li>
                <li className="flex items-center gap-3 text-sm font-label">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  Probability-based Easing
                </li>
                <li className="flex items-center gap-3 text-sm font-label">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  Async Sequence Loading
                </li>
              </ul>
            </div>
            
            <div className="lg:col-span-3 bg-[#050505] p-8 border-l border-outline-variant/10 overflow-x-auto">
              <div className="flex gap-4 mb-6 border-b border-outline-variant/10 pb-4">
                <button onClick={() => setActiveTab('react')} className={`text-[10px] font-label tracking-widest uppercase pb-2 ${activeTab === 'react' ? 'text-white border-b border-primary' : 'text-on-surface-variant hover:text-white'}`}>React</button>
                <button onClick={() => setActiveTab('vue')} className={`text-[10px] font-label tracking-widest uppercase pb-2 ${activeTab === 'vue' ? 'text-white border-b border-secondary' : 'text-on-surface-variant hover:text-white'}`}>Vue</button>
                <button onClick={() => setActiveTab('svelte')} className={`text-[10px] font-label tracking-widest uppercase pb-2 ${activeTab === 'svelte' ? 'text-white border-b border-tertiary' : 'text-on-surface-variant hover:text-white'}`}>Svelte</button>
              </div>
              <div className="font-label text-sm leading-7 whitespace-pre text-left overflow-hidden">
                <code className="text-on-surface-variant">
                  {snippets[activeTab as keyof typeof snippets]}
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="max-w-7xl mx-auto px-8 mb-32 text-center">
        <h2 className="font-headline text-5xl font-extrabold mb-12">Join the Ether.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <a href="https://discord.com" target="_blank" rel="noreferrer" className="group relative overflow-hidden p-12 rounded-lg bg-surface-container border border-outline-variant/10 text-left hover:border-primary/50 transition-all">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-[160px]">forum</span>
            </div>
            <div className="relative z-10">
              <span className="font-label text-secondary tracking-widest uppercase text-[10px] mb-4 block">Discussion</span>
              <h3 className="font-headline text-3xl font-bold mb-4">Discord Community</h3>
              <p className="text-on-surface-variant mb-6 max-w-xs">Chat with core contributors and show off your latest projects.</p>
              <div className="flex items-center gap-2 text-white font-bold group-hover:translate-x-2 transition-transform">
                Connect <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </a>
          <a href="https://github.com/Gxnza48/rand0m" target="_blank" rel="noreferrer" className="group relative overflow-hidden p-12 rounded-lg bg-surface-container border border-outline-variant/10 text-left hover:border-tertiary/50 transition-all">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-[160px]">terminal</span>
            </div>
            <div className="relative z-10">
              <span className="font-label text-tertiary tracking-widest uppercase text-[10px] mb-4 block">Open Source</span>
              <h3 className="font-headline text-3xl font-bold mb-4">GitHub Repository</h3>
              <p className="text-on-surface-variant mb-6 max-w-xs">Contribute to our SDKs and explore the core engine source code.</p>
              <div className="flex items-center gap-2 text-white font-bold group-hover:translate-x-2 transition-transform">
                Explore <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </a>
        </div>
      </section>
    </div>
  )
}
