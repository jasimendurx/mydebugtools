'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DocumentTextIcon, 
  ArrowPathIcon, 
  ArrowDownTrayIcon,
  DocumentDuplicateIcon,
  QuestionMarkCircleIcon,
  InformationCircleIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/react/24/outline';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypePrism from 'rehype-prism-plus';
import 'katex/dist/katex.min.css';
import 'prismjs/themes/prism.css';

const MARKDOWN_DRAFT_STORAGE_KEY = 'mydebugtools:markdown-preview:draft';

type NotificationType = 'success' | 'error' | 'info';

type StoredMarkdownDraft = {
  markdown: string;
  savedAt: string;
};

// Keyboard shortcuts
const keyboardShortcuts = [
  { key: 'Ctrl+S / Cmd+S', description: 'Save markdown' },
  { key: 'Ctrl+R / Cmd+R', description: 'Reset markdown' },
  { key: 'Ctrl+C / Cmd+C', description: 'Copy markdown' },
  { key: 'Ctrl+H / Cmd+H', description: 'Show/hide help' },
  { key: 'Ctrl+P / Cmd+P', description: 'Toggle preview mode' }
];

// Sample markdown
const sampleMarkdown = `# Welcome to Markdown Preview

## Features
- Live preview
- GitHub Flavored Markdown
- Math equations
- Code syntax highlighting
- Tables
- Task lists

### Math Equations
Inline math: $E = mc^2$

Block math:
$$
\\frac{n!}{k!(n-k)!} = \\binom{n}{k}
$$

### Code Blocks
\`\`\`javascript
function hello() {
  console.log('Hello, world!');
}
\`\`\`

### Tables
| Feature | Support |
|---------|---------|
| Tables | ✅ |
| Lists | ✅ |
| Code | ✅ |
| Math | ✅ |

### Task List
- [x] Create markdown preview
- [x] Add syntax highlighting
- [ ] Add more features
`;

export default function MarkdownPreviewPage() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [showHelp, setShowHelp] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: NotificationType} | null>(null);
  const [previewMode, setPreviewMode] = useState<'split' | 'preview' | 'edit'>('split');
  const [lastSavedMarkdown, setLastSavedMarkdown] = useState(sampleMarkdown);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [hasLoadedDraft, setHasLoadedDraft] = useState(false);

  const wordCount = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const characterCount = markdown.length;
  const lineCount = markdown ? markdown.split('\n').length : 0;
  const estimatedReadMinutes = wordCount === 0 ? 0 : Math.max(1, Math.ceil(wordCount / 200));
  const hasUnsavedChanges = markdown !== lastSavedMarkdown;

  // Show notification
  const showNotification = (message: string, type: NotificationType) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const persistDraft = (nextMarkdown: string, successMessage: string, successType: NotificationType = 'success') => {
    try {
      const savedAt = new Date().toISOString();
      const draftToStore: StoredMarkdownDraft = {
        markdown: nextMarkdown,
        savedAt,
      };

      localStorage.setItem(MARKDOWN_DRAFT_STORAGE_KEY, JSON.stringify(draftToStore));
      setLastSavedMarkdown(nextMarkdown);
      setLastSavedAt(savedAt);
      showNotification(successMessage, successType);
    } catch (error) {
      console.error('Failed to save markdown draft:', error);
      showNotification('Unable to save this draft locally', 'error');
    }
  };

  // Copy markdown to clipboard
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      showNotification('Markdown copied to clipboard', 'success');
    } catch (error) {
      console.error('Failed to copy markdown:', error);
      showNotification('Unable to copy markdown right now', 'error');
    }
  };

  // Reset markdown
  const resetMarkdown = () => {
    setMarkdown(sampleMarkdown);
    persistDraft(sampleMarkdown, 'Markdown reset to the sample draft', 'info');
  };

  const saveMarkdown = () => {
    persistDraft(markdown, 'Markdown saved locally');
  };

  const cyclePreviewMode = () => {
    setPreviewMode((prev) => {
      if (prev === 'split') return 'preview';
      if (prev === 'preview') return 'edit';
      return 'split';
    });
  };

  useEffect(() => {
    try {
      const storedDraft = localStorage.getItem(MARKDOWN_DRAFT_STORAGE_KEY);

      if (!storedDraft) {
        return;
      }

      const parsedDraft = JSON.parse(storedDraft) as Partial<StoredMarkdownDraft>;

      if (typeof parsedDraft.markdown === 'string') {
        setMarkdown(parsedDraft.markdown);
        setLastSavedMarkdown(parsedDraft.markdown);
        setLastSavedAt(typeof parsedDraft.savedAt === 'string' ? parsedDraft.savedAt : null);
      }
    } catch (error) {
      console.error('Failed to load markdown draft:', error);
    } finally {
      setHasLoadedDraft(true);
    }
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isEditableTarget = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      const isSaveShortcut = (e.ctrlKey || e.metaKey) && e.key === 's';
      const isResetShortcut = (e.ctrlKey || e.metaKey) && e.key === 'r';
      const isCopyShortcut = (e.ctrlKey || e.metaKey) && e.key === 'c';
      const isHelpShortcut = (e.ctrlKey || e.metaKey) && e.key === 'h';
      const isPreviewShortcut = (e.ctrlKey || e.metaKey) && e.key === 'p';

      if (isSaveShortcut) {
        e.preventDefault();
        saveMarkdown();
        return;
      }
      
      if (isResetShortcut) {
        e.preventDefault();
        resetMarkdown();
        return;
      }

      if (isHelpShortcut) {
        e.preventDefault();
        setShowHelp((prev) => !prev);
        return;
      }

      if (isPreviewShortcut) {
        e.preventDefault();
        cyclePreviewMode();
        return;
      }

      if (isEditableTarget) {
        return;
      }

      if (isCopyShortcut) {
        e.preventDefault();
        void copyToClipboard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [markdown, showHelp]);

  const savedStatusLabel = hasUnsavedChanges ? 'Unsaved changes' : lastSavedAt ? 'Saved locally' : 'Sample loaded';
  const savedStatusStyles = hasUnsavedChanges
    ? 'bg-amber-100 text-amber-900'
    : lastSavedAt
      ? 'bg-emerald-100 text-emerald-900'
      : 'bg-slate-100 text-slate-700';
  const lastSavedLabel = lastSavedAt
    ? new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(lastSavedAt))
    : 'Drafts stay on this device';

  return (
    <div className="container mx-auto p-4">
      {/* Notification */}
      {notification && (
        <div
          aria-live="polite"
          className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          notification.type === 'success' ? 'bg-green-500 text-white' :
          notification.type === 'error' ? 'bg-red-500 text-white' :
          'bg-blue-500 text-white'
        }`}
        >
          {notification.message}
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <DocumentTextIcon className="h-6 w-6 text-blue-500" />
              Markdown Preview
            </CardTitle>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowHelp(!showHelp)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                title="Show help"
              >
                <QuestionMarkCircleIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
          <CardDescription>
            Preview and edit Markdown with live rendering
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Help panel */}
          {showHelp && (
            <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-1">
                <InformationCircleIcon className="h-5 w-5 text-blue-500" />
                How to Use
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Basic Usage</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Write or paste your Markdown in the editor</li>
                    <li>See the live preview on the right</li>
                    <li>Use the toolbar for common actions</li>
                    <li>Toggle between edit, preview, and split modes</li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Keyboard Shortcuts</h4>
                  <ul className="space-y-1 text-sm">
                    {keyboardShortcuts.map((shortcut, index) => (
                      <li key={index} className="flex justify-between">
                        <span className="font-mono bg-gray-200 dark:bg-gray-700 px-1 rounded">{shortcut.key}</span>
                        <span>{shortcut.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button 
              onClick={saveMarkdown}
              className="flex items-center gap-1 px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Save
            </button>
            <button 
              onClick={() => setPreviewMode('split')}
              className={`flex items-center gap-1 px-3 py-1 rounded ${
                previewMode === 'split' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <EyeIcon className="h-4 w-4" />
              Split
            </button>
            <button 
              onClick={() => setPreviewMode('preview')}
              className={`flex items-center gap-1 px-3 py-1 rounded ${
                previewMode === 'preview' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <EyeIcon className="h-4 w-4" />
              Preview
            </button>
            <button 
              onClick={() => setPreviewMode('edit')}
              className={`flex items-center gap-1 px-3 py-1 rounded ${
                previewMode === 'edit' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <PencilIcon className="h-4 w-4" />
              Edit
            </button>
            <div className="flex-1" />
            <button 
              onClick={() => void copyToClipboard()}
              className="flex items-center gap-1 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              <DocumentDuplicateIcon className="h-4 w-4" />
              Copy
            </button>
            <button 
              onClick={resetMarkdown}
              className="flex items-center gap-1 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reset
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${savedStatusStyles}`}>
              {savedStatusLabel}
            </span>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">
              {wordCount} words
            </span>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">
              {characterCount} characters
            </span>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">
              {lineCount} lines
            </span>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">
              {estimatedReadMinutes} min read
            </span>
            {hasLoadedDraft && (
              <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {lastSavedAt ? `Last saved ${lastSavedLabel}` : lastSavedLabel}
              </span>
            )}
          </div>

          {/* Editor and Preview */}
          <div className={`grid gap-4 ${
            previewMode === 'split' ? 'grid-cols-1 md:grid-cols-2' :
            previewMode === 'preview' ? 'grid-cols-1' :
            'grid-cols-1'
          }`}>
            {(previewMode === 'split' || previewMode === 'edit') && (
              <div>
                <label htmlFor="markdown-editor" className="block text-sm font-medium mb-1">Editor</label>
                <textarea
                  id="markdown-editor"
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  className="w-full h-[500px] p-4 border rounded-md font-mono resize-none"
                  placeholder="Write your Markdown here..."
                />
              </div>
            )}
            {(previewMode === 'split' || previewMode === 'preview') && (
              <div>
                <label className="block text-sm font-medium mb-1">Preview</label>
                <div className="w-full h-[500px] p-4 border rounded-md overflow-auto prose dark:prose-invert max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex, rehypePrism]}
                  >
                    {markdown}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 
