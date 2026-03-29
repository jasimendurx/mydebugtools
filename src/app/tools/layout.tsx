'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  KeyIcon, ArrowsRightLeftIcon, DocumentTextIcon, DocumentCheckIcon,
  GlobeAltIcon, BeakerIcon, CommandLineIcon, PaintBrushIcon,
  AdjustmentsHorizontalIcon, BoltIcon, ChevronDownIcon,
} from '@heroicons/react/24/outline';
import { CurlyBracesIcon, Terminal, Github, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import AdSlot from '@/app/components/AdSlot';

const primary = [
  { name: 'JSON',        path: '/tools/json',       icon: CurlyBracesIcon },
  { name: 'API Tester',  path: '/tools/api',         icon: BeakerIcon },
  { name: 'JWT',         path: '/tools/jwt',         icon: KeyIcon },
  { name: 'Diff',        path: '/tools/code-diff',   icon: ArrowsRightLeftIcon },
  { name: 'Base64',      path: '/tools/base64',      icon: DocumentCheckIcon },
  { name: 'HTTP Status', path: '/tools/http-status', icon: GlobeAltIcon },
];

const more = [
  { name: 'HTML Editor',      path: '/tools/html',             icon: DocumentTextIcon },
  { name: 'Regex Tester',     path: '/tools/regex',            icon: CommandLineIcon },
  { name: 'Color Picker',     path: '/tools/color',            icon: PaintBrushIcon },
  { name: 'CSS Tools',        path: '/tools/css',              icon: AdjustmentsHorizontalIcon },
  { name: 'Markdown',         path: '/tools/markdown',         icon: DocumentTextIcon },
  { name: 'Crash Beautifier', path: '/tools/crash-beautifier', icon: BoltIcon },
];

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const on = (p: string) => pathname === p;

  return (
    <div style={{ background: 'var(--bg-page)', color: 'var(--text-base)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Navbar */}
      <nav className="sticky top-0 z-50"
           style={{ background: 'var(--nav-bg)', borderBottom: '1px solid var(--nav-border)' }}>
        <div className="max-w-[1800px] mx-auto px-4 lg:px-6 h-11 flex items-center gap-2">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 mr-3 no-underline">
            <div className="p-1 rounded" style={{ background: '#18181b' }}>
              <Terminal className="h-3.5 w-3.5" style={{ color: '#fafafa' }} strokeWidth={2.5} />
            </div>
            <span className="hidden sm:block text-xs font-semibold" style={{ color: '#52525b' }}>
              MyDebugTools
            </span>
          </Link>

          <div className="hidden lg:block h-4 w-px flex-shrink-0" style={{ background: '#27272a' }} />

          {/* All */}
          <Link href="/tools/all"
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors flex-shrink-0 no-underline"
                style={{
                  background: on('/tools/all') ? '#18181b' : 'transparent',
                  color: on('/tools/all') ? '#fafafa' : '#52525b',
                }}>
            <LayoutGrid className="h-3 w-3" />All
          </Link>

          {/* Primary tools */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 overflow-x-auto">
            {primary.map(t => {
              const Icon = t.icon;
              const active = on(t.path);
              return (
                <Link key={t.path} href={t.path}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors flex-shrink-0 no-underline"
                      style={{ background: active ? '#18181b' : 'transparent', color: active ? '#fafafa' : '#52525b' }}
                      onMouseEnter={e => { if (!active) { const el = e.currentTarget as HTMLElement; el.style.color = '#a1a1aa'; el.style.background = '#18181b'; } }}
                      onMouseLeave={e => { if (!active) { const el = e.currentTarget as HTMLElement; el.style.color = '#52525b'; el.style.background = 'transparent'; } }}>
                  <Icon className="h-3 w-3 flex-shrink-0" strokeWidth={2} />
                  {t.name}
                </Link>
              );
            })}

            {/* More */}
            <div className="relative flex-shrink-0">
              <button onClick={() => setMoreOpen(!moreOpen)}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors"
                      style={{ color: '#52525b' }}
                      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#a1a1aa'; el.style.background = '#18181b'; }}
                      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#52525b'; el.style.background = 'transparent'; }}>
                More <ChevronDownIcon className={`h-3 w-3 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
                  <div className="absolute top-full left-0 mt-1 py-1 rounded-lg shadow-xl w-44 z-50"
                       style={{ background: '#18181b', border: '1px solid #27272a' }}>
                    {more.map(t => {
                      const Icon = t.icon;
                      const active = on(t.path);
                      return (
                        <Link key={t.path} href={t.path} onClick={() => setMoreOpen(false)}
                              className="flex items-center gap-2 px-3 py-1.5 text-xs transition-colors no-underline"
                              style={{ color: active ? '#fafafa' : '#71717a', background: active ? '#27272a' : 'transparent' }}
                              onMouseEnter={e => { if (!active) { const el = e.currentTarget as HTMLElement; el.style.background = '#27272a'; el.style.color = '#fafafa'; } }}
                              onMouseLeave={e => { if (!active) { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = '#71717a'; } }}>
                          <Icon className="h-3 w-3 flex-shrink-0" />{t.name}
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right */}
          <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
            <a href="https://github.com/jasimvk/mydebugtools"
               target="_blank" rel="noopener noreferrer"
               className="hidden md:flex p-1.5 rounded-md transition-colors no-underline"
               style={{ color: '#3f3f46' }}
               onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#71717a'; el.style.background = '#18181b'; }}
               onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#3f3f46'; el.style.background = 'transparent'; }}>
              <Github className="h-4 w-4" />
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden p-1.5 rounded-md transition-colors"
                    style={{ color: '#52525b' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#18181b'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile */}
        {mobileOpen && (
          <div style={{ borderTop: '1px solid var(--nav-border)', background: '#0a0a0a' }}>
            <div className="px-4 py-3 grid grid-cols-2 gap-1">
              {[{ name: 'All Tools', path: '/tools/all', icon: LayoutGrid }, ...primary, ...more].map(t => {
                const Icon = t.icon;
                const active = on(t.path);
                return (
                  <Link key={t.path} href={t.path} onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md no-underline truncate"
                        style={{ color: active ? '#fafafa' : '#71717a', background: active ? '#27272a' : '#18181b' }}>
                    <Icon className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2} />{t.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Content */}
      <main className="flex-1 flex flex-col">
        <div className="flex-1">{children}</div>
        <div className="px-4 lg:px-6 py-3">
          <div className="max-w-[1800px] mx-auto">
            <AdSlot adSlot="8212501976" />
          </div>
        </div>
        <footer style={{ borderTop: '1px solid var(--nav-border)', background: 'var(--nav-bg)' }}>
          <div className="max-w-[1800px] mx-auto px-4 lg:px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {[
                  { label: '⭐ GitHub', href: 'https://github.com/jasimvk/mydebugtools', ext: true },
                  { label: 'Issues', href: 'https://github.com/jasimvk/mydebugtools/issues', ext: true },
                ].map(l => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center px-2.5 py-1.5 rounded-md text-xs transition-colors no-underline"
                     style={{ background: '#18181b', border: '1px solid #27272a', color: '#52525b' }}
                     onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#a1a1aa'; }}
                     onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#52525b'; }}>
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-4 text-xs" style={{ color: '#27272a' }}>
                <Link href="/privacy-policy" className="no-underline" style={{ color: '#27272a' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#52525b'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#27272a'; }}>Privacy</Link>
                <Link href="/terms-of-service" className="no-underline" style={{ color: '#27272a' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#52525b'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#27272a'; }}>Terms</Link>
                <Link href="/contact" className="no-underline" style={{ color: '#27272a' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#52525b'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#27272a'; }}>Contact</Link>
                <span>by <a href="https://x.com/jasimvk" target="_blank" rel="noopener noreferrer"
                             className="no-underline" style={{ color: '#3f3f46' }}>@jasimvk</a></span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
