import { CheckCircle2, Menu, Moon, Play, Sun, XCircle } from 'lucide-react';
import type { AtlasThemeMode } from '../../hooks/useTheme';
import type { MweBatchReport } from '../../types/atlas';

interface TopBarProps {
  readonly libraryName: string;
  readonly pillarName?: string | undefined;
  readonly apiName?: string | undefined;
  readonly themeMode: AtlasThemeMode;
  readonly onToggleTheme: () => void;
  readonly onGoOverview: () => void;
  readonly onRunAllMwe: () => void;
  readonly isRunningAll: boolean;
  readonly mweProgress?: { readonly done: number; readonly total: number } | undefined;
  readonly mweReport: MweBatchReport | null;
  readonly onOpenMobileSidebar: () => void;
}

export function TopBar({
  libraryName,
  pillarName,
  apiName,
  themeMode,
  onToggleTheme,
  onGoOverview,
  onRunAllMwe,
  isRunningAll,
  mweProgress,
  mweReport,
  onOpenMobileSidebar,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:px-6">
      {/* Left: Mobile menu button + Breadcrumb trail */}
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Mở danh mục API"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Điều hướng" className="flex min-w-0 items-center gap-1.5 text-sm">
          <button
            type="button"
            onClick={onGoOverview}
            className="font-display shrink-0 font-semibold text-slate-900 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
          >
            JSAtlas
          </button>
          <span aria-hidden="true" className="text-slate-400">
            /
          </span>
          <button
            type="button"
            onClick={onGoOverview}
            className="shrink-0 font-mono text-xs font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
          >
            {libraryName}
          </button>
          {pillarName && (
            <>
              <span aria-hidden="true" className="hidden text-slate-400 md:inline">
                /
              </span>
              <span className="hidden max-w-[200px] truncate text-xs text-slate-500 dark:text-slate-400 md:inline">
                {pillarName}
              </span>
            </>
          )}
          {apiName && (
            <>
              <span aria-hidden="true" className="text-slate-400">
                /
              </span>
              <span className="max-w-[180px] truncate font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 sm:max-w-[260px]">
                {apiName}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right: Self-test status readout + primary CTA + theme toggle */}
      <div className="flex shrink-0 items-center gap-3">
        {mweReport && !isRunningAll && (
          <button
            type="button"
            onClick={onGoOverview}
            className={`hidden items-center gap-1.5 text-xs font-medium md:inline-flex font-mono-tabular ${
              mweReport.failed === 0
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {mweReport.failed === 0 ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <XCircle className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="whitespace-nowrap">
              {mweReport.passed}/{mweReport.total} đạt · {mweReport.failed} failed
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onRunAllMwe}
          disabled={isRunningAll}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-blue-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70 dark:bg-blue-600 dark:hover:bg-blue-500 sm:px-3.5"
        >
          <Play className="h-3.5 w-3.5 shrink-0" />
          <span>
            {isRunningAll && mweProgress ? (
              `Đang chạy ${mweProgress.done}/${mweProgress.total}...`
            ) : (
              <>
                <span className="hidden sm:inline">Chạy kiểm định tất cả MWE</span>
                <span className="sm:hidden">Kiểm định MWE</span>
              </>
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeMode === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {themeMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
