import { useCallback, useMemo, useState } from 'react';
import { LIBRARIES, flattenLibraryItems } from '../data/libraries';
import type { ApiScope, JsApiItem, JsLibrary, JsMajorGroup } from '../types/atlas';

export type ScopeFilter = 'all' | ApiScope;

export function useLibraryExplorer() {
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>(LIBRARIES[0]!.id);
  const [selectedApiId, setSelectedApiId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [expandedPillars, setExpandedPillars] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const mg of LIBRARIES[0]!.majorGroups) {
      initial[mg.id] = true;
    }
    return initial;
  });

  const activeLibrary: JsLibrary = useMemo(
    () => LIBRARIES.find((l) => l.id === selectedLibraryId) ?? LIBRARIES[0]!,
    [selectedLibraryId]
  );

  const allItems = useMemo(() => flattenLibraryItems(activeLibrary), [activeLibrary]);

  const itemIndex = useMemo(() => {
    const map = new Map<string, { readonly item: JsApiItem; readonly pillar: JsMajorGroup; readonly groupName: string }>();
    for (const pillar of activeLibrary.majorGroups) {
      for (const group of pillar.groups) {
        for (const item of group.items) {
          map.set(item.id, { item, pillar, groupName: group.name });
        }
      }
    }
    return map;
  }, [activeLibrary]);

  const filteredPillars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeLibrary.majorGroups
      .filter((p) => scopeFilter === 'all' || p.scope === scopeFilter)
      .map((pillar) => {
        const groups = pillar.groups
          .map((group) => {
            const items = group.items.filter((item) => {
              if (!q) return true;
              return (
                item.name.toLowerCase().includes(q) ||
                item.title.toLowerCase().includes(q) ||
                item.summary.toLowerCase().includes(q) ||
                item.subpath.toLowerCase().includes(q)
              );
            });
            return { ...group, items };
          })
          .filter((g) => g.items.length > 0);
        return { ...pillar, groups };
      })
      .filter((p) => p.groups.length > 0);
  }, [activeLibrary, scopeFilter, searchQuery]);

  const selectedEntry = selectedApiId ? itemIndex.get(selectedApiId) ?? null : null;

  const togglePillar = useCallback((pillarId: string) => {
    setExpandedPillars((prev) => ({ ...prev, [pillarId]: !prev[pillarId] }));
  }, []);

  const selectLibrary = useCallback((id: string) => {
    setSelectedLibraryId(id);
    setSelectedApiId(null);
  }, []);

  const selectApi = useCallback((id: string | null) => {
    setSelectedApiId(id);
  }, []);

  return {
    libraries: LIBRARIES,
    activeLibrary,
    allItems,
    filteredPillars,
    selectedApiId,
    selectedEntry,
    searchQuery,
    setSearchQuery,
    scopeFilter,
    setScopeFilter,
    expandedPillars,
    togglePillar,
    selectLibrary,
    selectApi,
  };
}
