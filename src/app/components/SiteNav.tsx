'use client';

import Link from 'next/link';
import { Terminal, Github } from 'lucide-react';

export default function SiteNav() {
  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: 'var(--nav-bg)', borderBottom: '1px solid var(--nav-border)' }}
    >
      <div className="max-w-5xl mx-auto px-6 h-[52px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="p-1.5 rounded" style={{ background: '#18181b' }}>
            <Terminal className="h-4 w-4" style={{ color: '#fafafa' }} strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold" style={{ color: '#fafafa' }}>MyDebugTools</span>
          <span
            className="hidden sm:block text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ background: '#27272a', color: '#52525b' }}
          >
            OSS
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/jasimvk/mydebugtools"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors no-underline"
            style={{ color: '#71717a', border: '1px solid #27272a' }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = '#fafafa';
              el.style.background = '#18181b';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = '#71717a';
              el.style.background = 'transparent';
            }}
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <Link
            href="/tools"
            className="btn-primary text-xs px-3.5 py-1.5 rounded-md no-underline"
            style={{ color: '#fafafa' }}
          >
            Browse Tools
          </Link>
        </div>
      </div>
    </header>
  );
}
