import { renderCanvas } from 'fastappliedchemistry/canvas';
import { renderSvg } from 'fastappliedchemistry/svg';
import { contrastRatio, THEME_IDS } from 'fastappliedchemistry/themes';
import type { CanvasContext2DLike, SceneIR, ThemeId } from 'fastappliedchemistry/types';
import { AlertCircle, CheckCircle2, Layers } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { PreviewTabId, SandboxRunResult } from '../../types/atlas';

interface JsLiveRunnerProps {
  readonly result: SandboxRunResult | null;
  readonly isRunning: boolean;
  readonly preferredTab?: PreviewTabId | undefined;
}

const TABS: readonly { readonly id: PreviewTabId; readonly label: string }[] = [
  { id: 'svg', label: 'SVG' },
  { id: 'canvas', label: 'Canvas' },
  { id: 'metrics', label: 'Chỉ số' },
  { id: 'table', label: 'Bảng' },
  { id: 'swatches', label: 'Bảng màu' },
  { id: 'json', label: 'JSON' },
];

export function JsLiveRunner({ result, isRunning, preferredTab }: JsLiveRunnerProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>(preferredTab ?? 'json');
  const [hiddenLayers, setHiddenLayers] = useState<Record<string, boolean>>({});
  const [previewThemeOverride, setPreviewThemeOverride] = useState<ThemeId | 'default'>('default');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Pick the most informative default tab whenever a new result arrives
  useEffect(() => {
    setHiddenLayers({});
    setPreviewThemeOverride('default');
    if (!result) return;
    if (preferredTab) {
      if (preferredTab === 'svg' && (result.svg || result.scene)) {
        setActiveTab('svg');
        return;
      }
      if (preferredTab === 'canvas' && result.scene) {
        setActiveTab('canvas');
        return;
      }
      if (preferredTab === 'swatches' && result.themes && result.themes.length > 0) {
        setActiveTab('swatches');
        return;
      }
      if (preferredTab === 'table' && result.table) {
        setActiveTab('table');
        return;
      }
      if (preferredTab === 'metrics' && result.metrics.length > 0) {
        setActiveTab('metrics');
        return;
      }
    }
    if (result.svg || result.scene) {
      setActiveTab('svg');
    } else if (result.themes && result.themes.length > 0) {
      setActiveTab('swatches');
    } else if (result.table) {
      setActiveTab('table');
    } else if (result.metrics.length > 0) {
      setActiveTab('metrics');
    } else {
      setActiveTab('json');
    }
  }, [result, preferredTab]);

  const effectiveScene: SceneIR | null = useMemo(() => {
    if (!result?.scene) return null;
    if (previewThemeOverride === 'default') return result.scene;
    return { ...result.scene, theme: previewThemeOverride };
  }, [result?.scene, previewThemeOverride]);

  const visibleLayerIds = useMemo(() => {
    if (!effectiveScene) return undefined;
    return effectiveScene.layers
      .filter((l) => !hiddenLayers[l.id])
      .map((l) => l.id);
  }, [effectiveScene, hiddenLayers]);

  const renderedSvg = useMemo(() => {
    if (effectiveScene) {
      return renderSvg(effectiveScene, {
        responsive: true,
        ...(visibleLayerIds ? { visibleLayers: visibleLayerIds } : {}),
      });
    }
    return result?.svg ?? null;
  }, [effectiveScene, visibleLayerIds, result?.svg]);

  // Paint onto <canvas> using fastappliedchemistry/canvas whenever Canvas tab is active
  useEffect(() => {
    if (activeTab !== 'canvas' || !effectiveScene || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(effectiveScene.width * dpr);
    canvas.height = Math.round(effectiveScene.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderCanvas(effectiveScene, ctx as unknown as CanvasContext2DLike, {
      pixelRatio: dpr,
      ...(visibleLayerIds ? { visibleLayers: visibleLayerIds } : {}),
    });
  }, [activeTab, effectiveScene, visibleLayerIds]);

  const toggleLayer = (layerId: string) => {
    setHiddenLayers((prev) => ({ ...prev, [layerId]: !prev[layerId] }));
  };

  return (
    <section
      aria-label="Kết quả chạy trực tiếp JsLiveRunner"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Tab bar + status readout */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div role="tablist" aria-label="Chế độ xem trước kết quả" className="flex flex-wrap items-center gap-1">
          {TABS.map((tab) => {
            const hasData =
              tab.id === 'json' ||
              (tab.id === 'svg' && Boolean(renderedSvg)) ||
              (tab.id === 'canvas' && Boolean(effectiveScene)) ||
              (tab.id === 'metrics' && Boolean(result && result.metrics.length > 0)) ||
              (tab.id === 'table' && Boolean(result?.table)) ||
              (tab.id === 'swatches' && Boolean(result?.themes && result.themes.length > 0));
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`h-8 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                    : hasData
                      ? 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono-tabular">
          {isRunning ? (
            <span className="text-slate-500 dark:text-slate-400">Đang thực thi sandbox...</span>
          ) : result ? (
            result.ok ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Thành công · {result.durationMs} ms</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Lỗi · {result.durationMs} ms</span>
              </span>
            )
          ) : null}
        </div>
      </div>

      {/* Multi-layer & Theme controls when viewing SceneIR in SVG or Canvas */}
      {effectiveScene && (activeTab === 'svg' || activeTab === 'canvas') && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Lớp SceneIR:</span>
            </span>
            {effectiveScene.layers.map((layer) => (
              <label key={layer.id} className="inline-flex cursor-pointer items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={!hiddenLayers[layer.id]}
                  onChange={() => toggleLayer(layer.id)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700"
                />
                <span>{layer.label ?? layer.id}</span>
              </label>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="scene-theme-select" className="text-slate-500 dark:text-slate-400">
              Theme:
            </label>
            <select
              id="scene-theme-select"
              value={previewThemeOverride}
              onChange={(e) => setPreviewThemeOverride(e.target.value as ThemeId | 'default')}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="default">Mặc định ({result?.scene?.theme})</option>
              {THEME_IDS.map((tid) => (
                <option key={tid} value={tid}>
                  {tid}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Main Preview Body */}
      <div className="p-4">
        {result && !result.ok && (
          <div
            role="alert"
            className="mb-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <div className="font-semibold">Lỗi thực thi trong sandbox:</div>
            <pre className="mt-1 whitespace-pre-wrap font-mono">{result.error}</pre>
          </div>
        )}

        {activeTab === 'svg' && (
          renderedSvg ? (
            <div className="space-y-3">
              <div
                data-testid="live-svg-stage"
                className="mx-auto max-w-3xl overflow-hidden rounded-md border border-slate-200 bg-white dark:border-slate-700"
                dangerouslySetInnerHTML={{ __html: renderedSvg }}
              />
              {effectiveScene && effectiveScene.latexLabels.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Nhãn KaTeX nhúng:</span>
                  {effectiveScene.latexLabels.map((lbl) => (
                    <code key={lbl.id} className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
                      {lbl.latex}
                    </code>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              API này không trả về đồ họa SVG. Hãy xem tab Chỉ số, Bảng hoặc JSON.
            </p>
          )
        )}

        {activeTab === 'canvas' && (
          effectiveScene ? (
            <div className="mx-auto max-w-3xl overflow-hidden rounded-md border border-slate-200 bg-white dark:border-slate-700">
              <canvas
                ref={canvasRef}
                data-testid="live-canvas-stage"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          ) : (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              API này không trả về đối tượng SceneIR để kết xuất lên Canvas 2D.
            </p>
          )
        )}

        {activeTab === 'metrics' && (
          result && result.metrics.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.metrics.map((m, idx) => (
                <div
                  key={`${m.label}-${idx}`}
                  className="rounded-md border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-1 break-words font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono-tabular">
                    {m.value}
                  </div>
                  {m.subtext && (
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {m.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              Chưa có chỉ số số học đơn lẻ để hiển thị. Xem đầy đủ cấu trúc tại tab JSON.
            </p>
          )
        )}

        {activeTab === 'table' && (
          result?.table ? (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {result.table.title}
              </div>
              <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
                      {result.table.columns.map((col) => (
                        <th
                          key={col.key}
                          className="whitespace-nowrap px-3 py-2 font-semibold text-slate-700 dark:text-slate-300"
                        >
                          {col.label}
                          {col.unit ? ` (${col.unit})` : ''}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {result.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        {result.table!.columns.map((col) => {
                          const cell = row[col.key];
                          const isNum = typeof cell === 'number';
                          return (
                            <td
                              key={col.key}
                              className={`px-3 py-2 text-slate-800 dark:text-slate-200 ${
                                isNum ? 'font-mono-tabular' : ''
                              }`}
                            >
                              {cell === null || cell === undefined ? '—' : String(cell)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              API này không xuất dữ liệu dạng bảng (DataTable hoặc mảng đối tượng).
            </p>
          )
        )}

        {activeTab === 'swatches' && (
          result?.themes && result.themes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {result.themes.map((t) => {
                const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
                const swatchEntries: readonly [string, string][] = [
                  ['canvas', t.slots.canvas],
                  ['grid', t.slots.grid],
                  ['axis', t.slots.axis],
                  ['ink', t.slots.ink],
                  ['primary', t.slots.primary],
                  ['secondary', t.slots.secondary],
                  ['accent', t.slots.accent],
                  ['highlight', t.slots.highlight],
                ];
                return (
                  <div
                    key={t.id}
                    className="rounded-md border border-slate-200 p-3.5 dark:border-slate-800"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t.meta.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {t.id} · {t.meta.mode} · {t.meta.category}
                        </div>
                      </div>
                      <div className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-mono-tabular">
                        WCAG {ratio}:1
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-2">
                      {swatchEntries.map(([name, hex]) => (
                        <div key={name} className="space-y-1">
                          <div
                            className="h-8 w-full rounded border border-slate-300/80 dark:border-slate-700"
                            style={{ backgroundColor: hex }}
                          />
                          <div className="truncate font-mono text-[10px] text-slate-600 dark:text-slate-400">
                            {name}
                          </div>
                          <div className="font-mono text-[10px] text-slate-400">{hex}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              Chọn các API trong Trụ cột 4 (./themes) để xem bảng màu và độ tương phản WCAG AA.
            </p>
          )
        )}

        {activeTab === 'json' && (
          <pre className="max-h-[420px] overflow-auto rounded-md bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
            {result?.jsonText ?? '// Chưa có dữ liệu'}
          </pre>
        )}
      </div>
    </section>
  );
}
