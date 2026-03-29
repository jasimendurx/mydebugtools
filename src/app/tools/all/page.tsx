'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  KeyIcon, ArrowsRightLeftIcon, DocumentTextIcon, DocumentCheckIcon,
  GlobeAltIcon, BeakerIcon, CommandLineIcon, PaintBrushIcon,
  AdjustmentsHorizontalIcon, CubeTransparentIcon, BoltIcon,
  BuildingLibraryIcon, MagnifyingGlassIcon, ArrowRightIcon,
} from '@heroicons/react/24/outline';
import { CurlyBracesIcon } from 'lucide-react';

type Tool = {
  name: string;
  desc: string;
  path: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  cat: string;
  tag?: string;
};

const cats = [
  { id: 'all',    label: 'All' },
  { id: 'data',   label: 'Data & Encoding' },
  { id: 'web',    label: 'Web & API' },
  { id: 'code',   label: 'Code & Diff' },
  { id: 'design', label: 'Design & CSS' },
  { id: 'debug',  label: 'Debug' },
];

const tools: Tool[] = [
  { name: 'JSON Formatter',    desc: 'Format, validate, tree-view JSON',                cat: 'data',   path: '/tools/json',             icon: CurlyBracesIcon,           tag: 'Popular' },
  { name: 'Base64 Encoder',    desc: 'Encode/decode Base64 strings and binary files',   cat: 'data',   path: '/tools/base64',           icon: DocumentCheckIcon },
  { name: 'JWT Decoder',       desc: 'Decode JWT and verify signatures & expiry',       cat: 'data',   path: '/tools/jwt',              icon: KeyIcon,                   tag: 'Popular' },
  { name: 'Markdown Preview',  desc: 'Live GitHub-flavored markdown editor',            cat: 'data',   path: '/tools/markdown',         icon: DocumentTextIcon },
  { name: 'API Tester',        desc: 'REST client with collections, auth & metrics',    cat: 'web',    path: '/tools/api',              icon: BeakerIcon,                tag: 'Flagship' },
  { name: 'HTTP Status Codes', desc: 'Reference for all HTTP status codes',             cat: 'web',    path: '/tools/http-status',      icon: GlobeAltIcon },
  { name: 'HTML Editor',       desc: 'WYSIWYG editor with email-safe HTML export',      cat: 'web',    path: '/tools/html',             icon: DocumentTextIcon },
  { name: 'Code Diff',         desc: 'Side-by-side diff with syntax highlighting',      cat: 'code',   path: '/tools/code-diff',        icon: ArrowsRightLeftIcon },
  { name: 'Regex Tester',      desc: 'Live regex with capture group details',           cat: 'code',   path: '/tools/regex',            icon: CommandLineIcon,           tag: 'New' },
  { name: 'Build Diff',        desc: 'Compare build outputs between releases',          cat: 'code',   path: '/tools/build-diff',       icon: CubeTransparentIcon },
  { name: 'Bundle Analyzer',   desc: 'Analyze JS bundle sizes',                         cat: 'code',   path: '/tools/bundle-analyzer',  icon: BuildingLibraryIcon },
  { name: 'CSS Tools',         desc: 'Minify, beautify and validate CSS',               cat: 'design', path: '/tools/css',              icon: AdjustmentsHorizontalIcon },
  { name: 'Color Picker',      desc: 'Convert HEX/RGB/HSL and generate palettes',      cat: 'design', path: '/tools/color',            icon: PaintBrushIcon },
  { name: 'Icon Finder',       desc: 'Search icon packs, copy SVG or React code',      cat: 'design', path: '/tools/icons',            icon: CubeTransparentIcon },
  { name: 'Crash Beautifier',  desc: 'Format stack traces and identify root causes',   cat: 'debug',  path: '/tools/crash-beautifier', icon: BoltIcon },
  { name: 'Database Query',    desc: 'Run SQLite queries in-browser',                   cat: 'debug',  path: '/tools/database',         icon: BuildingLibraryIcon },
  { name: 'RN Profiling',      desc: 'Timeline visualization for RN startup profiling',cat: 'debug',  path: '/tools/startup-profiling',icon: BoltIcon },
];

export default function AllToolsPage() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');

  const filtered = tools.filter(t =>
    (cat === 'all' || t.cat === cat) &&
    (!q || t.name.toLowerCase().includes(q.toLowerCase()) || t.desc.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>

      {/* Header */}
      <div className="section-divider" style={{ background: 'var(--bg-subtle)' }}>
        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-black mb-1" style={{ color: 'var(--text-hi)' }}>All Tools</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {tools.length} free utilities — no signup, no paywall
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Search + filters */}
        <div className="flex flex-col sm:flex-row gap-2.5 mb-8">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5"
                                  style={{ color: 'var(--text-faint)' }} />
            <input type="text" placeholder="Search…" value={q} onChange={e => setQ(e.target.value)}
                   className="pl-8 pr-4 py-2 text-xs rounded-lg w-48 outline-none"
                   style={{ background: 'var(--bg-page)', border: '1px solid var(--border-base)', color: 'var(--text-hi)' }} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cats.map(c => (
              <button key={c.id} onClick={() => setCat(c.id)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg transition-all"
                      style={{
                        background: cat === c.id ? 'var(--text-hi)' : 'var(--bg-muted)',
                        color: cat === c.id ? '#fafafa' : 'var(--text-muted)',
                        border: cat === c.id ? '1px solid var(--text-hi)' : '1px solid var(--border-light)',
                      }}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
            {filtered.map(tool => {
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
                    <Icon className="h-3.5 w-3.5" style={{ color: 'var(--text-base)' }} strokeWidth={2} />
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
                      {tool.tag === 'Flagship' && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                              style={{ background: 'var(--bg-muted)', color: 'var(--text-muted)', border: '1px solid var(--border-light)' }}>
                          ★
                        </span>
                      )}
                    </div>
                    <p className="text-xs line-clamp-2" style={{ color: 'var(--text-faint)' }}>{tool.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No tools match &quot;{q}&quot;</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 pt-8 section-divider text-center">
          <p className="text-xs mb-3" style={{ color: 'var(--text-faint)' }}>
            Missing a tool?{' '}
            <a href="https://github.com/jasimvk/mydebugtools/issues"
               target="_blank" rel="noopener noreferrer"
               className="no-underline font-medium" style={{ color: 'var(--text-base)' }}>
              Open an issue on GitHub
              <ArrowRightIcon className="inline h-3 w-3 ml-0.5" />
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
