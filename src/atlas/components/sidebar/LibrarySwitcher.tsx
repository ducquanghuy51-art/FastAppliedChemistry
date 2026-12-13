import { FlaskConical } from 'lucide-react';
import type { JsLibrary } from '../../types/atlas';

interface LibrarySwitcherProps {
  readonly libraries: readonly JsLibrary[];
  readonly activeLibraryId: string;
  readonly onSelectLibrary: (id: string) => void;
}

export function LibrarySwitcher({
  libraries,
  activeLibraryId,
  onSelectLibrary,
}: LibrarySwitcherProps) {
  const active = libraries.find((l) => l.id === activeLibraryId) ?? libraries[0]!;

  return (
    <div className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-700 text-white dark:bg-blue-600">
          <FlaskConical className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          {libraries.length > 1 ? (
            <select
              aria-label="Chọn gói thư viện"
              value={activeLibraryId}
              onChange={(e) => onSelectLibrary(e.target.value)}
              className="w-full rounded border border-slate-200 bg-white px-2 py-1 font-mono text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {libraries.map((lib) => (
                <option key={lib.id} value={lib.id}>
                  {lib.packageName} v{lib.version}
                </option>
              ))}
            </select>
          ) : (
            <div className="truncate font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {active.packageName}
            </div>
          )}
          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            <span>v{active.version}</span>
            <span aria-hidden="true">·</span>
            <span>{active.itemCount} API</span>
            <span aria-hidden="true">·</span>
            <span>8 subpaths</span>
          </div>
        </div>
      </div>
    </div>
  );
}
