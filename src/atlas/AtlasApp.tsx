import { useCallback, useState } from 'react';
import { ApiDetail } from './components/detail/ApiDetail';
import { TopBar } from './components/layout/TopBar';
import { LibraryOverview } from './components/overview/LibraryOverview';
import { Sidebar } from './components/sidebar/Sidebar';
import { useLibraryExplorer } from './hooks/useLibraryExplorer';
import { useTheme } from './hooks/useTheme';
import { runAllMweSuite } from './runtime/workerRunner';
import type { MweBatchReport } from './types/atlas';

export function AtlasApp() {
  const { mode, toggleTheme } = useTheme();
  const explorer = useLibraryExplorer();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isRunningAll, setIsRunningAll] = useState(false);
  const [mweProgress, setMweProgress] = useState<{ readonly done: number; readonly total: number } | undefined>(
    undefined
  );
  const [mweReport, setMweReport] = useState<MweBatchReport | null>(null);

  const handleRunAllMwe = useCallback(async () => {
    setIsRunningAll(true);
    setMweProgress({ done: 0, total: explorer.allItems.length });
    const report = await runAllMweSuite(explorer.allItems, (done, total) => {
      setMweProgress({ done, total });
    });
    setMweReport(report);
    setIsRunningAll(false);
    setMweProgress(undefined);
    // Navigate to overview so user immediately sees the full pass/fail table
    explorer.selectApi(null);
  }, [explorer]);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        libraries={explorer.libraries}
        activeLibrary={explorer.activeLibrary}
        filteredPillars={explorer.filteredPillars}
        selectedApiId={explorer.selectedApiId}
        searchQuery={explorer.searchQuery}
        onSearchChange={explorer.setSearchQuery}
        scopeFilter={explorer.scopeFilter}
        onScopeChange={explorer.setScopeFilter}
        expandedPillars={explorer.expandedPillars}
        onTogglePillar={explorer.togglePillar}
        onSelectLibrary={explorer.selectLibrary}
        onSelectApi={explorer.selectApi}
        mweReport={mweReport}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          libraryName={explorer.activeLibrary.packageName}
          pillarName={explorer.selectedEntry?.pillar.name}
          apiName={explorer.selectedEntry?.item.name}
          themeMode={mode}
          onToggleTheme={toggleTheme}
          onGoOverview={() => explorer.selectApi(null)}
          onRunAllMwe={() => void handleRunAllMwe()}
          isRunningAll={isRunningAll}
          mweProgress={mweProgress}
          mweReport={mweReport}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        <main className="flex-1">
          {explorer.selectedEntry ? (
            <ApiDetail
              item={explorer.selectedEntry.item}
              pillarName={explorer.selectedEntry.pillar.name}
              groupName={explorer.selectedEntry.groupName}
              onSelectApi={explorer.selectApi}
            />
          ) : (
            <LibraryOverview
              library={explorer.activeLibrary}
              onSelectApi={explorer.selectApi}
              onRunAllMwe={() => void handleRunAllMwe()}
              isRunningAll={isRunningAll}
              mweProgress={mweProgress}
              mweReport={mweReport}
            />
          )}
        </main>
      </div>
    </div>
  );
}
