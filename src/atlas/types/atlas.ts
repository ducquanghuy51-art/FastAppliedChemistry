import type { DataTable, SceneIR, ThemeSpec } from 'fastappliedchemistry/types';

export type ApiScope = 'public' | 'internal';

export interface ModuleDependency {
  readonly name: string;
  readonly purpose: string;
}

export interface ApiDependency {
  readonly name: string;
  readonly targetId?: string;
  readonly note: string;
}

export interface ApiParameter {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly description: string;
}

export type PreviewTabId = 'svg' | 'canvas' | 'metrics' | 'table' | 'swatches' | 'json';

export interface JsApiItem {
  readonly id: string;
  readonly groupId: string;
  readonly name: string;
  readonly title: string;
  readonly kind: 'function' | 'class' | 'const' | 'type' | 'driver';
  readonly subpath: string;
  readonly summary: string;
  readonly definition: string;
  readonly modules: readonly ModuleDependency[];
  readonly relatedApis: readonly ApiDependency[];
  readonly syntax: {
    readonly signature: string;
    readonly parameters: readonly ApiParameter[];
    readonly returnType?: string;
  };
  readonly exampleCode: string;
  readonly exampleCaption?: string;
  readonly preferredTab?: PreviewTabId;
}

export interface JsGroup {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly items: readonly JsApiItem[];
}

export interface JsMajorGroup {
  readonly id: string;
  readonly scope: ApiScope;
  readonly name: string;
  readonly description: string;
  readonly groups: readonly JsGroup[];
}

export interface JsLibrary {
  readonly id: string;
  readonly name: string;
  readonly packageName: string;
  readonly version: string;
  readonly description: string;
  readonly majorGroups: readonly JsMajorGroup[];
  readonly itemCount: number;
  readonly groupCount: number;
}

export interface MetricEntry {
  readonly label: string;
  readonly value: string;
  readonly subtext?: string;
}

export interface SandboxRunResult {
  readonly ok: boolean;
  readonly durationMs: number;
  readonly error?: string;
  readonly logs: readonly string[];
  readonly svg?: string;
  readonly scene?: SceneIR;
  readonly table?: DataTable;
  readonly themes?: readonly ThemeSpec[];
  readonly metrics: readonly MetricEntry[];
  readonly jsonText: string;
}

export interface MweCheckItemResult {
  readonly id: string;
  readonly name: string;
  readonly subpath: string;
  readonly ok: boolean;
  readonly durationMs: number;
  readonly hasVisual: boolean;
  readonly error?: string;
}

export interface MweBatchReport {
  readonly total: number;
  readonly passed: number;
  readonly failed: number;
  readonly totalDurationMs: number;
  readonly completedAt: string;
  readonly results: readonly MweCheckItemResult[];
}
