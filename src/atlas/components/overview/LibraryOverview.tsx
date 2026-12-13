import {
  analyzeComplexCFT,
  analyzeFireTriangle,
  computeTitrationCurve,
  createCoordinationComplex,
  createCrudeOilFeed,
  createOrganicSubstrate,
  createTitrationExperiment,
  FUEL_PRESETS,
  simulateFractionalDistillation,
  simulateOrganicMechanism,
} from 'fastappliedchemistry';
import {
  buildCrystalFieldScene,
  buildDistillationColumnScene,
  buildFireTriangleScene,
  buildMechanismScene,
  buildTitrationLabScene,
} from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
import { ArrowRight, CheckCircle2, Play, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { JsLibrary, MweBatchReport } from '../../types/atlas';

interface LibraryOverviewProps {
  readonly library: JsLibrary;
  readonly onSelectApi: (id: string) => void;
  readonly onRunAllMwe: () => void;
  readonly isRunningAll: boolean;
  readonly mweProgress?: { readonly done: number; readonly total: number } | undefined;
  readonly mweReport: MweBatchReport | null;
}

const SHOWCASE_TABS = [
  { id: 'distillation', label: 'Tháp chưng cất dầu mỏ', apiId: 'fac-build-distillation-scene' },
  { id: 'fire', label: 'Tam giác cháy nổ & LEL–UEL', apiId: 'fac-build-fire-scene' },
  { id: 'mechanism', label: 'Cơ chế mũi tên cong', apiId: 'fac-build-mechanism-scene' },
  { id: 'cft', label: 'Giản đồ trường tinh thể CFT', apiId: 'fac-build-cft-scene' },
  { id: 'titration', label: 'Chuẩn độ & Burette', apiId: 'fac-build-titration-scene' },
] as const;

type ShowcaseTabId = (typeof SHOWCASE_TABS)[number]['id'];

export function LibraryOverview({
  library,
  onSelectApi,
  onRunAllMwe,
  isRunningAll,
  mweProgress,
  mweReport,
}: LibraryOverviewProps) {
  const [activeShowcase, setActiveShowcase] = useState<ShowcaseTabId>('distillation');

  const showcaseSvg = useMemo(() => {
    switch (activeShowcase) {
      case 'distillation': {
        const feed = createCrudeOilFeed('overview_crude', {
          name: 'Dầu thô mỏ Bạch Hổ',
          apiGravity: 38.6,
          sulfurPct: 0.04,
          massTonnes: 1000,
        });
        return renderSvg(buildDistillationColumnScene(simulateFractionalDistillation(feed), { theme: 'sgk-vietnam' }));
      }
      case 'fire': {
        const fire = analyzeFireTriangle({
          fuel: FUEL_PRESETS.methane,
          fuelConcentrationPct: 9.2,
          oxygenPct: 21,
          ambientTempC: 28,
          hasSpark: true,
        });
        return renderSvg(buildFireTriangleScene(fire, { theme: 'sgk-vietnam' }));
      }
      case 'mechanism': {
        const sub = createOrganicSubstrate('overview_propene', {
          name: 'Propene',
          formula: 'CH3-CH=CH2',
          degree: 'secondary',
          functionalGroup: 'alkene',
        });
        return renderSvg(
          buildMechanismScene(simulateOrganicMechanism('A_E', { substrate: sub, reagent: 'HBr' }), {
            theme: 'sgk-vietnam',
          })
        );
      }
      case 'cft': {
        const cx = createCoordinationComplex('overview_ti', {
          formula: '[Ti(H2O)6]3+',
          centralMetal: 'Ti',
          oxidationState: 3,
          dElectrons: 1,
          ligand: 'H2O',
          ligandFieldStrength: 'moderate',
          coordinationNumber: 6,
          deltaSplittingCm1: 20300,
        });
        return renderSvg(buildCrystalFieldScene(analyzeComplexCFT(cx), { theme: 'sgk-vietnam' }));
      }
      case 'titration': {
        const exp = createTitrationExperiment('overview_tit', {
          kindType: 'weak-acid-strong-base',
          analyteName: 'CH3COOH',
          titrantName: 'NaOH',
          analyteVolumeMl: 25,
          analyteConcentrationM: 0.1,
          titrantConcentrationM: 0.1,
          pKa: 4.76,
        });
        return renderSvg(buildTitrationLabScene(computeTitrationCurve(exp), { theme: 'sgk-vietnam' }));
      }
    }
  }, [activeShowcase]);

  const currentShowcaseMeta = SHOWCASE_TABS.find((t) => t.id === activeShowcase)!;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 lg:px-8">
      {/* Hero Summary */}
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end">
        <div className="max-w-3xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span>{library.packageName}</span>
            <span aria-hidden="true">·</span>
            <span>v{library.version}</span>
            <span aria-hidden="true">·</span>
            <span>Zero Runtime Dependencies</span>
            <span aria-hidden="true">·</span>
            <span>Pure TypeScript ESM</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-[-0.01em] text-slate-900 dark:text-slate-100 sm:text-3xl">
            Hóa học Ứng dụng &amp; Dựng hình SceneIR Đa lớp
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {library.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onRunAllMwe}
          disabled={isRunningAll}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 disabled:cursor-wait disabled:opacity-70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
        >
          <Play className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
          <span>
            {isRunningAll && mweProgress
              ? `Đang kiểm định ${mweProgress.done}/${mweProgress.total}...`
              : `Kiểm định toàn bộ ${library.itemCount} MWE`}
          </span>
        </button>
      </section>

      {/* Quantitative Package Metrics Strip */}
      <section
        aria-label="Thông số chuẩn hóa gói thư viện"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {[
          { label: 'Tổng số API', value: String(library.itemCount), sub: '100% có MWE thật' },
          { label: 'Trụ cột JSAtlas', value: '7', sub: 'MAJOR_PILLARS' },
          { label: 'Subpath Exports', value: '8', sub: '. · ./ir · ./svg · ...' },
          { label: 'Theme WCAG AA', value: '12', sub: 'Tương phản ≥ 4.5:1' },
          { label: 'Mã lỗi chuẩn', value: '12', sub: 'Fail-fast ErrorCode' },
          { label: 'Phụ thuộc ngoài', value: '0', sub: 'Pure TS + deepFreeze' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono-tabular">
              {kpi.value}
            </div>
            <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
              {kpi.sub}
            </div>
          </div>
        ))}
      </section>

      {/* Live MWE Batch Verification Report (appears when user clicks "Chạy kiểm định tất cả MWE") */}
      {mweReport && (
        <section
          aria-label="Báo cáo kiểm định MWE"
          data-testid="mwe-verification-report"
          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-2">
              {mweReport.failed === 0 ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              )}
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Kết quả kiểm định MWE toàn gói
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-mono-tabular">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {mweReport.passed}/{mweReport.total} đạt
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span
                className={
                  mweReport.failed === 0
                    ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                    : 'font-semibold text-rose-700 dark:text-rose-400'
                }
              >
                {mweReport.failed} failed
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {mweReport.totalDurationMs} ms lúc {mweReport.completedAt}
              </span>
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/30">
                  <th className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-400">API</th>
                  <th className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-400">Subpath</th>
                  <th className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-400">Trạng thái</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-600 dark:text-slate-400">
                    Thời gian
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {mweReport.results.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => onSelectApi(r.id)}
                        className="font-mono font-medium text-blue-700 hover:underline dark:text-blue-400"
                      >
                        {r.name}
                      </button>
                    </td>
                    <td className="px-4 py-2 font-mono text-slate-500 dark:text-slate-400">
                      {r.subpath}
                    </td>
                    <td className="px-4 py-2">
                      {r.ok ? (
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          Đạt
                        </span>
                      ) : (
                        <span className="font-medium text-rose-700 dark:text-rose-400">
                          Lỗi: {r.error}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-slate-500 dark:text-slate-400 font-mono-tabular">
                      {r.durationMs} ms
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Interactive Live SceneIR Showcase */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Mẫu SceneIR Hóa học Ứng dụng">
            {SHOWCASE_TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeShowcase === tab.id}
                onClick={() => setActiveShowcase(tab.id)}
                className={`h-8 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                  activeShowcase === tab.id
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                    : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelectApi(currentShowcaseMeta.apiId)}
            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            <span>Mở mã nguồn &amp; chỉnh sửa</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-4">
          <div
            className="mx-auto max-w-3xl overflow-hidden rounded-md border border-slate-200 bg-white dark:border-slate-700"
            dangerouslySetInnerHTML={{ __html: showcaseSvg }}
          />
        </div>
      </section>

      {/* 7 Major Pillars Directory Cards */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          7 Trụ cột API theo chuẩn guide-003
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {library.majorGroups.map((pillar) => {
            const items = pillar.groups.flatMap((g) => g.items);
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {pillar.name}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                      {items.length} API · {pillar.scope}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {items.slice(0, 5).map((api) => (
                    <button
                      key={api.id}
                      type="button"
                      onClick={() => onSelectApi(api.id)}
                      className="font-mono text-xs text-blue-700 hover:underline dark:text-blue-400"
                    >
                      {api.name}
                    </button>
                  ))}
                  {items.length > 5 && (
                    <span className="font-mono text-[11px] text-slate-400">
                      +{items.length - 5} API khác
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
