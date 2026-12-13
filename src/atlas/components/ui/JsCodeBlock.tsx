import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface JsCodeBlockProps {
  readonly code: string;
  readonly defaultCode: string;
  readonly caption?: string | undefined;
  readonly isRunning: boolean;
  readonly onChange: (next: string) => void;
  readonly onRun: () => void;
  readonly onReset: () => void;
}

export function JsCodeBlock({
  code,
  defaultCode,
  caption,
  isRunning,
  onChange,
  onRun,
  onReset,
}: JsCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const isDirty = code !== defaultCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard denial in restricted iframes
    }
  };

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="min-w-0 text-xs font-medium text-slate-700 dark:text-slate-300">
          {caption ?? 'Ví dụ tối thiểu chạy trực tiếp (ESM Sandbox)'}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {isDirty && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Khôi phục</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Đã chép' : 'Chép mã'}</span>
          </button>
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded bg-blue-700 px-3 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-70 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Play className="h-3 w-3" />
            <span>{isRunning ? 'Đang chạy...' : 'Chạy thử'}</span>
          </button>
        </div>
      </div>

      <textarea
        aria-label="Mã ví dụ JavaScript ESM"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        rows={Math.min(18, Math.max(6, code.split('\n').length + 1))}
        className="block w-full resize-y bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 focus:outline-none"
      />
    </section>
  );
}
