import type { DataTable, SceneIR, ThemeSpec } from 'fastappliedchemistry/types';
import type { MetricEntry, SandboxRunResult } from '../types/atlas';

export const MODULE_LOADERS: Record<string, () => Promise<Record<string, unknown>>> = {
  fastappliedchemistry: async () => (await import('fastappliedchemistry')) as Record<string, unknown>,
  'fastappliedchemistry/ir': async () => (await import('fastappliedchemistry/ir')) as Record<string, unknown>,
  'fastappliedchemistry/svg': async () => (await import('fastappliedchemistry/svg')) as Record<string, unknown>,
  'fastappliedchemistry/canvas': async () => (await import('fastappliedchemistry/canvas')) as Record<string, unknown>,
  'fastappliedchemistry/themes': async () => (await import('fastappliedchemistry/themes')) as Record<string, unknown>,
  'fastappliedchemistry/errors': async () => (await import('fastappliedchemistry/errors')) as Record<string, unknown>,
  'fastappliedchemistry/serialization': async () =>
    (await import('fastappliedchemistry/serialization')) as Record<string, unknown>,
  'fastappliedchemistry/types': async () =>
    (await import('fastappliedchemistry/types')) as Record<string, unknown>,
};

export function safeJsonStringify(value: unknown, space = 2): string {
  const seen = new WeakSet<object>();
  return JSON.stringify(
    value,
    (_key, val: unknown) => {
      if (typeof val === 'bigint') {
        return `${val.toString()}n`;
      }
      if (typeof val === 'number') {
        if (Number.isNaN(val)) return 'NaN';
        if (val === Number.POSITIVE_INFINITY) return 'Infinity';
        if (val === Number.NEGATIVE_INFINITY) return '-Infinity';
      }
      if (val !== null && typeof val === 'object') {
        if (seen.has(val)) return '[Circular]';
        seen.add(val);
      }
      return val;
    },
    space
  );
}

/**
 * Rewrites ESM import statements in MWE code into lookups against __modules["..."],
 * and strips type-only imports so pure JS execution works cleanly in the sandbox.
 */
export function transformImports(rawCode: string): {
  readonly code: string;
  readonly specifiers: readonly string[];
} {
  const specifiers = new Set<string>();
  const lines = rawCode.split('\n');
  const outLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^import\s+type\b/.test(trimmed)) {
      outLines.push(`// ${trimmed}`);
      continue;
    }

    // import * as alias from 'specifier';
    const nsMatch = /^import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s+['"]([^'"]+)['"];?\s*$/.exec(
      trimmed
    );
    if (nsMatch) {
      const alias = nsMatch[1]!;
      const spec = nsMatch[2]!;
      specifiers.add(spec);
      outLines.push(`const ${alias} = __modules[${JSON.stringify(spec)}];`);
      continue;
    }

    // import { a, b as c } from 'specifier';
    const namedMatch = /^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?\s*$/.exec(trimmed);
    if (namedMatch) {
      const bindingsRaw = namedMatch[1]!;
      const spec = namedMatch[2]!;
      specifiers.add(spec);
      const destructured = bindingsRaw
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && !s.startsWith('type '))
        .map((s) => s.replace(/\s+as\s+/g, ': '))
        .join(', ');
      if (destructured.length > 0) {
        outLines.push(`const { ${destructured} } = __modules[${JSON.stringify(spec)}];`);
      }
      continue;
    }

    outLines.push(line);
  }

  return {
    code: outLines.join('\n'),
    specifiers: Array.from(specifiers),
  };
}

function isSceneIR(val: unknown): val is SceneIR {
  return (
    val !== null &&
    typeof val === 'object' &&
    (val as { kind?: unknown }).kind === 'scene-ir' &&
    Array.isArray((val as { layers?: unknown }).layers)
  );
}

function isDataTable(val: unknown): val is DataTable {
  return (
    val !== null &&
    typeof val === 'object' &&
    (val as { kind?: unknown }).kind === 'data-table' &&
    Array.isArray((val as { columns?: unknown }).columns) &&
    Array.isArray((val as { rows?: unknown }).rows)
  );
}

function isThemeSpec(val: unknown): val is ThemeSpec {
  return (
    val !== null &&
    typeof val === 'object' &&
    typeof (val as { id?: unknown }).id === 'string' &&
    typeof (val as { slots?: unknown }).slots === 'object' &&
    (val as { slots?: { canvas?: unknown } }).slots?.canvas !== undefined
  );
}

function isMathValue(val: unknown): val is { readonly value: number | null; readonly display: string; readonly exact?: string } {
  return (
    val !== null &&
    typeof val === 'object' &&
    typeof (val as { display?: unknown }).display === 'string' &&
    'value' in val
  );
}

function extractMetrics(obj: unknown, prefix = '', acc: MetricEntry[] = []): MetricEntry[] {
  if (obj === null || obj === undefined || acc.length >= 16) return acc;
  if (typeof obj === 'string' || typeof obj === 'number' || typeof obj === 'boolean' || typeof obj === 'bigint') {
    acc.push({ label: prefix || 'Kết quả', value: String(obj) });
    return acc;
  }
  if (isMathValue(obj)) {
    acc.push({
      label: prefix || 'Giá trị',
      value: obj.display,
      ...(obj.exact ? { subtext: obj.exact } : {}),
    });
    return acc;
  }
  if (typeof obj === 'object' && !Array.isArray(obj)) {
    for (const [key, val] of Object.entries(obj)) {
      if (
        key === 'svg' ||
        key === 'scene' ||
        key === 'points' ||
        key === 'layers' ||
        key === 'primitives' ||
        key === 'latexLabels' ||
        key === 'table' ||
        key === 'themes' ||
        key === 'theme'
      ) {
        continue;
      }
      if (isMathValue(val)) {
        acc.push({
          label: prefix ? `${prefix}.${key}` : key,
          value: val.display,
          ...(val.exact ? { subtext: val.exact } : {}),
        });
      } else if (
        typeof val === 'number' ||
        typeof val === 'boolean' ||
        (typeof val === 'string' && val.length <= 64 && !val.startsWith('<svg'))
      ) {
        acc.push({
          label: prefix ? `${prefix}.${key}` : key,
          value: String(val),
        });
      } else if (
        val !== null &&
        typeof val === 'object' &&
        !Array.isArray(val) &&
        !isSceneIR(val) &&
        !isDataTable(val) &&
        !isThemeSpec(val) &&
        prefix === ''
      ) {
        extractMetrics(val, key, acc);
      }
      if (acc.length >= 16) break;
    }
  }
  return acc;
}

function inferTableFromOutput(output: unknown): DataTable | undefined {
  if (isDataTable(output)) return output;
  if (output === null || typeof output !== 'object') return undefined;
  const rec = output as Record<string, unknown>;
  if (isDataTable(rec.table)) return rec.table;

  // Check if any property is an array of uniform plain objects (e.g. fractions, steps, components, rankedSpecies)
  const candidates: readonly { readonly key: string; readonly title: string }[] = [
    { key: 'fractions', title: 'Các phân đoạn chưng cất' },
    { key: 'components', title: 'Thành phần phối trộn' },
    { key: 'productDistribution', title: 'Phân bố sản phẩm chế biến' },
    { key: 'rankedSpecies', title: 'Xếp hạng độ bền tiểu phân trung gian' },
    { key: 'steps', title: 'Các bước sơ cấp cơ chế phản ứng' },
    { key: 'elementalCompositionPct', title: 'Thành phần phần trăm nguyên tố' },
    { key: 'recommendedDoses', title: 'Liều lượng phân bón khuyến nghị' },
    { key: 'issues', title: 'Danh sách cảnh báo tương kỵ' },
    { key: 'warnings', title: 'Cảnh báo an toàn cháy nổ' },
  ];

  const inspectTarget = (target: Record<string, unknown>): DataTable | undefined => {
    for (const c of candidates) {
      const arr = target[c.key];
      if (Array.isArray(arr) && arr.length > 0 && typeof arr[0] === 'object' && arr[0] !== null) {
        const first = arr[0] as Record<string, unknown>;
        const keys = Object.keys(first).filter((k) => {
          const v = first[k];
          return typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' || Array.isArray(v);
        });
        if (keys.length === 0) continue;
        return {
          kind: 'data-table',
          title: c.title,
          columns: keys.slice(0, 6).map((k) => ({ key: k, label: k })),
          rows: arr.map((row) => {
            const r = row as Record<string, unknown>;
            const clean: Record<string, string | number | boolean | null> = {};
            for (const k of keys.slice(0, 6)) {
              const val = r[k];
              clean[k] = Array.isArray(val) ? val.join(' – ') : ((val as string | number | boolean | null) ?? null);
            }
            return clean;
          }),
        };
      }
    }
    return undefined;
  };

  const direct = inspectTarget(rec);
  if (direct) return direct;
  if (rec.result && typeof rec.result === 'object') {
    return inspectTarget(rec.result as Record<string, unknown>);
  }
  return undefined;
}

export async function executeSandboxCode(rawCode: string): Promise<SandboxRunResult> {
  const t0 = performance.now();
  const logs: string[] = [];

  try {
    const { code, specifiers } = transformImports(rawCode);
    const loadedModules: Record<string, Record<string, unknown>> = {};

    for (const spec of specifiers) {
      const loader = MODULE_LOADERS[spec];
      if (!loader) {
        throw new Error(`Module không được phép trong sandbox: "${spec}"`);
      }
      loadedModules[spec] = await loader();
    }

    const sandboxConsole = {
      log: (...args: unknown[]) => logs.push(args.map((a) => (typeof a === 'string' ? a : safeJsonStringify(a, 0))).join(' ')),
      warn: (...args: unknown[]) => logs.push(`[WARN] ${args.map(String).join(' ')}`),
      error: (...args: unknown[]) => logs.push(`[ERR] ${args.map(String).join(' ')}`),
    };

    const wrappedBody = `
      "use strict";
      ${code}
    `;

    // eslint-disable-next-line no-new-func
    const runner = new Function('__modules', 'console', `return (async () => { ${wrappedBody} })();`) as (
      modules: Record<string, Record<string, unknown>>,
      consoleObj: typeof sandboxConsole
    ) => Promise<unknown>;

    const output = await runner(loadedModules, sandboxConsole);
    const durationMs = Number((performance.now() - t0).toFixed(2));

    let svg: string | undefined;
    let scene: SceneIR | undefined;
    let themes: ThemeSpec[] | undefined;

    if (typeof output === 'string' && output.trim().startsWith('<svg')) {
      svg = output;
    } else if (isSceneIR(output)) {
      scene = output;
    } else if (isThemeSpec(output)) {
      themes = [output];
    } else if (Array.isArray(output) && output.length > 0 && isThemeSpec(output[0])) {
      themes = output as ThemeSpec[];
    } else if (output !== null && typeof output === 'object') {
      const rec = output as Record<string, unknown>;
      if (typeof rec.svg === 'string' && rec.svg.trim().startsWith('<svg')) {
        svg = rec.svg;
      }
      if (isSceneIR(rec.scene)) {
        scene = rec.scene;
      }
      if (isThemeSpec(rec.theme)) {
        themes = [rec.theme];
      } else if (Array.isArray(rec.themes) && rec.themes.length > 0 && isThemeSpec(rec.themes[0])) {
        themes = rec.themes as ThemeSpec[];
      }
    }

    // If scene is available without svg, auto-render SVG via fastappliedchemistry/svg
    if (scene && !svg) {
      const svgMod = await MODULE_LOADERS['fastappliedchemistry/svg']!();
      const renderSvgFn = svgMod.renderSvg as (s: SceneIR) => string;
      svg = renderSvgFn(scene);
    }

    const table = inferTableFromOutput(output);
    const metrics = extractMetrics(output);
    const jsonText = safeJsonStringify(output, 2) ?? 'undefined';

    return {
      ok: true,
      durationMs,
      logs,
      ...(svg !== undefined ? { svg } : {}),
      ...(scene !== undefined ? { scene } : {}),
      ...(table !== undefined ? { table } : {}),
      ...(themes !== undefined ? { themes } : {}),
      metrics,
      jsonText,
    };
  } catch (err) {
    const durationMs = Number((performance.now() - t0).toFixed(2));
    const message = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      durationMs,
      error: message,
      logs,
      metrics: [],
      jsonText: safeJsonStringify({ error: message }, 2),
    };
  }
}
