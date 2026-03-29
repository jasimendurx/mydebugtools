'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  ArrowRightIcon, BeakerIcon, KeyIcon,
  DocumentCheckIcon, CommandLineIcon,
  GlobeAltIcon, ArrowsRightLeftIcon,
} from '@heroicons/react/24/outline';
import { Terminal, CurlyBraces, Github } from 'lucide-react';

const tools = [
  { name: 'JSON Formatter', desc: 'Format, validate & tree-view JSON',          path: '/tools/json',        icon: CurlyBraces,         tag: null },
  { name: 'API Tester',     desc: 'REST client with collections & auth',         path: '/tools/api',         icon: BeakerIcon,          tag: null },
  { name: 'JWT Decoder',    desc: 'Decode & verify JWT tokens',                  path: '/tools/jwt',         icon: KeyIcon,             tag: null },
  { name: 'Base64',         desc: 'Encode / decode Base64 & files',              path: '/tools/base64',      icon: DocumentCheckIcon,   tag: null },
  { name: 'Code Diff',      desc: 'Side-by-side diff with syntax highlighting',  path: '/tools/code-diff',   icon: ArrowsRightLeftIcon, tag: null },
  { name: 'Regex Tester',   desc: 'Live regex with capture groups',              path: '/tools/regex',       icon: CommandLineIcon,     tag: 'New' },
  { name: 'HTTP Status',    desc: 'Complete HTTP status code reference',          path: '/tools/http-status', icon: GlobeAltIcon,        tag: null },
];

const termLines = [
  { prompt: '$', text: 'mydebugtools list',                             color: '#e4e4e7' },
  { prompt: '→', text: 'json  jwt  base64  diff  regex  api  css  …',  color: '#a1a1aa' },
  { prompt: '$', text: '▌',                                             color: '#fafafa', cursor: true },
];

function TerminalBlock() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count >= termLines.length) return;
    const t = setTimeout(() => setCount(c => c + 1), count === 0 ? 400 : 600);
    return () => clearTimeout(t);
  }, [count]);
  return (
    <div className="rounded-xl overflow-hidden text-sm font-mono"
         style={{ background: '#09090b', border: '1px solid #27272a' }}>
      <div className="flex items-center gap-1.5 px-4 py-3" style={{ borderBottom: '1px solid #27272a' }}>
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3f3f46' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3f3f46' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3f3f46' }} />
        <span className="ml-3 text-xs" style={{ color: '#3f3f46' }}>~/mydebugtools</span>
      </div>
      <div className="p-5 space-y-2 min-h-[100px]">
        {termLines.slice(0, count).map((l, i) => (
          <div key={i} className="flex items-center gap-3">
            <span style={{ color: '#3f3f46', userSelect: 'none' }}>{l.prompt}</span>
            <span style={{ color: l.color }} className={l.cursor ? 'animate-cursor-blink' : ''}>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: 'var(--bg-page)', color: 'var(--text-base)' }}>

      {/* Nav */}
      <header className="sticky top-0 z-50"
              style={{ background: 'var(--nav-bg)', borderBottom: '1px solid var(--nav-border)' }}>
        <div className="max-w-5xl mx-auto px-6 h-[52px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="p-1.5 rounded" style={{ background: '#18181b' }}>
              <Terminal className="h-4 w-4" style={{ color: '#fafafa' }} strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold" style={{ color: '#fafafa' }}>MyDebugTools</span>
            <span className="hidden sm:block text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ background: '#27272a', color: '#52525b' }}>OSS</span>
          </Link>

          <div className="flex items-center gap-2">
            <a href="https://github.com/jasimvk/mydebugtools"
               target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors no-underline"
               style={{ color: '#71717a', border: '1px solid #27272a' }}
               onMouseEnter={e => {
                 const el = e.currentTarget as HTMLElement;
                 el.style.color = '#fafafa'; el.style.background = '#18181b';
               }}
               onMouseLeave={e => {
                 const el = e.currentTarget as HTMLElement;
                 el.style.color = '#71717a'; el.style.background = 'transparent';
               }}>
              <Github className="h-3.5 w-3.5" /><span>GitHub</span>
            </a>
            <Link href="/tools" className="btn-primary text-xs px-3.5 py-1.5 rounded-md no-underline"
                  style={{ color: '#fafafa' }}>
              Browse Tools
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative" style={{ background: 'var(--bg-page)' }}>
        <div className="absolute inset-0 bg-dots opacity-50 pointer-events-none"
             style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black 30%, transparent 100%)' }} />
        <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-10">
          <div className="grid lg:grid-cols-[1fr_380px] gap-14 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="chip-green flex items-center gap-1.5 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Open Source
                </span>
                <span className="chip-hi text-xs">MIT</span>
                <span className="chip text-xs">Free forever</span>
              </div>

              <h1 className="text-[2.5rem] md:text-[3.25rem] font-black leading-[1.1] tracking-tight mb-5"
                  style={{ color: 'var(--text-hi)' }}>
                Developer tools
                <br />
                <span style={{ color: 'var(--text-faint)' }}>that just work.</span>
              </h1>

              <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: 'var(--text-muted)' }}>
                30+ utilities for formatting, validating, and debugging.
                Runs entirely in your browser — no signup, no server, no tracking.
              </p>

              <div className="flex items-center gap-3">
                <Link href="/tools/all" className="btn-primary no-underline"
                      style={{ color: '#fafafa', padding: '0.6rem 1.1rem' }}>
                  Explore all tools
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a href="https://github.com/jasimvk/mydebugtools"
                   target="_blank" rel="noopener noreferrer"
                   className="btn-ghost no-underline"
                   style={{ padding: '0.6rem 1.1rem' }}>
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
            <div className="hidden lg:block"><TerminalBlock /></div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section-divider" style={{ background: 'var(--bg-subtle)' }}>
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-hi)' }}>Tools</h2>
            <Link href="/tools/all" className="flex items-center gap-1 text-xs font-medium no-underline"
                  style={{ color: 'var(--text-muted)' }}>
              All 30+ <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {tools.map(tool => {
              const Icon = tool.icon;
              return (
                <Link key={tool.path} href={tool.path}
                      className="group flex items-start gap-3 p-4 rounded-lg transition-all no-underline"
                      style={{ background: 'var(--bg-page)', border: '1px solid var(--border-light)' }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = 'var(--border-strong)';
                        el.style.boxShadow = '0 2px 8px rgba(0,0,0,.05)';
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = 'var(--border-light)';
                        el.style.boxShadow = 'none';
                      }}>
                  <div className="p-1.5 rounded-md flex-shrink-0 mt-0.5"
                       style={{ background: 'var(--bg-muted)' }}>
                    <Icon className="h-3.5 w-3.5" style={{ color: 'var(--text-base)' }} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-sm font-semibold truncate" style={{ color: 'var(--text-hi)' }}>
                        {tool.name}
                      </span>
                      {tool.tag === 'New' && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                              style={{ background: 'var(--oss-green-bg)', color: 'var(--oss-green)' }}>
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>{tool.desc}</p>
                  </div>
                </Link>
              );
            })}

            <Link href="/tools/all"
                  className="group flex items-center justify-center gap-2 p-4 rounded-lg transition-all no-underline"
                  style={{ background: 'var(--bg-muted)', border: '1px dashed var(--border-base)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-strong)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-base)'; }}>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>30+ tools</span>
              <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform"
                              style={{ color: 'var(--text-faint)' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--nav-bg)', borderTop: '1px solid var(--nav-border)' }}>
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5" style={{ color: '#3f3f46' }} />
              <span className="text-xs font-medium" style={{ color: '#3f3f46' }}>MyDebugTools</span>
              <span className="text-xs px-1.5 py-0.5 rounded font-mono"
                    style={{ background: '#18181b', color: '#3f3f46', border: '1px solid #27272a' }}>MIT</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              {[
                { label: '⭐ Star on GitHub', href: 'https://github.com/jasimvk/mydebugtools', ext: true },
                { label: 'Issues', href: 'https://github.com/jasimvk/mydebugtools/issues', ext: true },
                { label: 'Privacy', href: '/privacy-policy', ext: false },
              ].map(l =>
                l.ext ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                     className="no-underline" style={{ color: '#3f3f46' }}
                     onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#71717a'; }}
                     onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#3f3f46'; }}>
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.label} href={l.href} className="no-underline" style={{ color: '#3f3f46' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#71717a'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#3f3f46'; }}>
                    {l.label}
                  </Link>
                )
              )}
            </div>
            <p className="text-xs" style={{ color: '#27272a' }}>
              by <a href="https://x.com/jasimvk" target="_blank" rel="noopener noreferrer"
                    className="no-underline" style={{ color: '#3f3f46' }}>@jasimvk</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
