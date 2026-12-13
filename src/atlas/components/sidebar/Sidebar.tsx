import { ChevronDown, ChevronRight, Home, Search, X } from 'lucide-react';
import type { ScopeFilter } from '../../hooks/useLibraryExplorer';
import type { JsLibrary, JsMajorGroup, MweBatchReport } from '../../types/atlas';
import { LibrarySwitcher } from './LibrarySwitcher';

interface SidebarProps {
  readonly libraries: readonly JsLibrary[];
  readonly activeLibrary: JsLibrary;
  readonly filteredPillars: readonly JsMajorGroup[];
  readonly selectedApiId: string | null;
  readonly searchQuery: string;
  readonly onSearchChange: (q: string) => void;
  readonly scopeFilter: ScopeFilter;
  readonly onScopeChange: (s: ScopeFilter) => void;
  readonly expandedPillars: Readonly<Record<string, boolean>>;
  readonly onTogglePillar: (id: string) => void;
  readonly onSelectLibrary: (id: string) => void;
  readonly onSelectApi: (id: string | null) => void;
  readonly mweReport: MweBatchReport | null;
  readonly mobileOpen: boolean;
  readonly onCloseMobile: () => void;
}

export function Sidebar({
  libraries,
  activeLibrary,
  filteredPillars,
  selectedApiId,
  searchQuery,
  onSearchChange,
  scopeFilter,
  onScopeChange,
  expandedPillars,
  onTogglePillar,
  onSelectLibrary,
  onSelectApi,
  mweReport,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const statusMap = new Map<string, boolean>();
  if (mweReport) {
    for (const r of mweReport.results) {
      statusMap.set(r.id, r.ok);
    }
  }

  const handleSelectApi = (id: string | null) => {
    onSelectApi(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <aside
      aria-label="Danh mục API fastappliedchemistry"
      className="flex h-full w-72 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between lg:block">
        <div className="flex-1">
          <LibrarySwitcher
            libraries={libraries}
            activeLibraryId={activeLibrary.id}
            onSelectLibrary={onSelectLibrary}
          />
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng danh mục"
          className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Search & Scope Filter */}
      <div className="space-y-2.5 border-b border-slate-200 p-3 dark:border-slate-800">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm API, subpath, chuyên đề..."
            aria-label="Tìm kiếm API"
            className="h-9 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
          />
        </div>

        <div
          role="group"
          aria-label="Lọc phạm vi API"
          className="grid grid-cols-3 gap-1 rounded-md bg-slate-100 p-0.5 dark:bg-slate-800"
        >
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'public', label: 'Public' },
              { id: 'internal', label: 'Types' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onScopeChange(tab.id)}
              className={`h-7 whitespace-nowrap rounded text-xs font-medium transition-colors ${
                scopeFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleSelectApi(null)}
          className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs font-medium transition-colors ${
            selectedApiId === null
              ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Home className="h-3.5 w-3.5 shrink-0" />
          <span>Tổng quan thư viện</span>
        </button>
      </div>

      {/* 7 Major Pillars Tree */}
      <nav aria-label="7 Trụ cột API" className="flex-1 overflow-y-auto px-2.5 py-3">
        {filteredPillars.length === 0 ? (
          <div className="px-2 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            Không tìm thấy API khớp với “{searchQuery}”.
          </div>
        ) : (
          <div className="space-y-2">
            {filteredPillars.map((pillar) => {
              const isOpen = searchQuery.trim().length > 0 || expandedPillars[pillar.id] !== false;
              const pillarItemCount = pillar.groups.reduce((s, g) => s + g.items.length, 0);

              return (
                <div key={pillar.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => onTogglePillar(pillar.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                      <span className="truncate">{pillar.name}</span>
                    </span>
                    <span className="shrink-0 text-[11px] font-normal text-slate-400 font-mono-tabular">
                      {pillarItemCount}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-1 space-y-2 pl-3">
                      {pillar.groups.map((group) => (
                        <div key={group.id}>
                          <div className="px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {group.name}
                          </div>
                          <ul className="space-y-0.5">
                            {group.items.map((item) => {
                              const active = selectedApiId === item.id;
                              const checkStatus = statusMap.get(item.id);
                              return (
                                <li key={item.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleSelectApi(item.id)}
                                    className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors ${
                                      active
                                        ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                                    }`}
                                  >
                                    <span className="truncate font-mono text-xs">{item.name}</span>
                                    <span className="flex shrink-0 items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                                      {checkStatus !== undefined && (
                                        <span
                                          className={
                                            checkStatus
                                              ? 'text-emerald-600 dark:text-emerald-400'
                                              : 'text-rose-600 dark:text-rose-400'
                                          }
                                        >
                                          {checkStatus ? 'OK' : 'ERR'}
                                        </span>
                                      )}
                                      <span>{item.subpath}</span>
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden h-screen shrink-0 lg:sticky lg:top-0 lg:block">{sidebarContent}</div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
