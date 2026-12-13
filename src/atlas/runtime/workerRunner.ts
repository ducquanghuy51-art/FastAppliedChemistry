import type { JsApiItem, MweBatchReport, MweCheckItemResult, SandboxRunResult } from '../types/atlas';
import { executeSandboxCode } from './sandboxCore';

let workerInstance: Worker | null = null;
let workerFailed = false;
let reqCounter = 0;

interface PendingRequest {
  readonly resolve: (res: SandboxRunResult) => void;
  readonly timer: ReturnType<typeof setTimeout>;
}

const pending = new Map<number, PendingRequest>();

function ensureWorker(): Worker | null {
  if (workerFailed || typeof Worker === 'undefined') {
    return null;
  }
  if (!workerInstance) {
    try {
      workerInstance = new Worker(new URL('./sandboxWorker.ts', import.meta.url), {
        type: 'module',
      });
      workerInstance.onmessage = (event: MessageEvent<{ readonly id: number; readonly result: SandboxRunResult }>) => {
        const entry = pending.get(event.data.id);
        if (entry) {
          clearTimeout(entry.timer);
          pending.delete(event.data.id);
          entry.resolve(event.data.result);
        }
      };
      workerInstance.onerror = () => {
        workerFailed = true;
        workerInstance?.terminate();
        workerInstance = null;
        for (const [id, entry] of pending.entries()) {
          clearTimeout(entry.timer);
          pending.delete(id);
          entry.resolve({
            ok: false,
            durationMs: 0,
            error: 'Worker initialization error, falling back...',
            logs: [],
            metrics: [],
            jsonText: '{}',
          });
        }
      };
    } catch {
      workerFailed = true;
      return null;
    }
  }
  return workerInstance;
}

/**
 * Executes an MWE snippet inside the isolated Web Worker with a hard timeout,
 * transparently falling back to async in-process execution if the environment restricts module workers.
 */
export async function runInSandbox(code: string, timeoutMs = 4500): Promise<SandboxRunResult> {
  const worker = ensureWorker();
  if (!worker) {
    return executeSandboxCode(code);
  }

  return new Promise<SandboxRunResult>((resolve) => {
    const id = ++reqCounter;
    const timer = setTimeout(() => {
      pending.delete(id);
      workerInstance?.terminate();
      workerInstance = null;
      resolve({
        ok: false,
        durationMs: timeoutMs,
        error: `Hết thời gian thực thi (${timeoutMs} ms).`,
        logs: [],
        metrics: [],
        jsonText: JSON.stringify({ error: 'Execution timeout' }, null, 2),
      });
    }, timeoutMs);

    pending.set(id, {
      timer,
      resolve: (res) => {
        if (!res.ok && res.error === 'Worker initialization error, falling back...') {
          void executeSandboxCode(code).then(resolve);
          return;
        }
        resolve(res);
      },
    });
    worker.postMessage({ id, code });
  });
}

/**
 * Runs 100% of MWEs across the library and returns a complete verification report.
 */
export async function runAllMweSuite(
  items: readonly JsApiItem[],
  onProgress?: (completed: number, total: number) => void
): Promise<MweBatchReport> {
  const started = performance.now();
  const results: MweCheckItemResult[] = [];

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i]!;
    const res = await runInSandbox(item.exampleCode, 4000);
    results.push({
      id: item.id,
      name: item.name,
      subpath: item.subpath,
      ok: res.ok,
      durationMs: res.durationMs,
      hasVisual: Boolean(res.svg || res.scene || res.themes || res.table),
      ...(res.error ? { error: res.error } : {}),
    });
    onProgress?.(i + 1, items.length);
  }

  const passed = results.filter((r) => r.ok).length;
  const failed = results.length - passed;
  return {
    total: results.length,
    passed,
    failed,
    totalDurationMs: Number((performance.now() - started).toFixed(1)),
    completedAt: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
    results,
  };
}
