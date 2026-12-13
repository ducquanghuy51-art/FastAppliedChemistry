import { ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { runInSandbox } from '../../runtime/workerRunner';
import type { JsApiItem, SandboxRunResult } from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

interface ApiDetailProps {
  readonly item: JsApiItem;
  readonly pillarName: string;
  readonly groupName: string;
  readonly onSelectApi: (id: string) => void;
}

export function ApiDetail({ item, pillarName, groupName, onSelectApi }: ApiDetailProps) {
  const [code, setCode] = useState<string>(item.exampleCode);
  const [result, setResult] = useState<SandboxRunResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const execute = useCallback(async (sourceCode: string) => {
    setIsRunning(true);
    const res = await runInSandbox(sourceCode);
    setResult(res);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    setCode(item.exampleCode);
    void execute(item.exampleCode);
  }, [item, execute]);

  return (
    <article className="mx-auto max-w-5xl space-y-6 px-4 py-6 lg:px-8">
      {/* Header */}
      <header className="space-y-2 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <span>fastappliedchemistry{item.subpath === '.' ? '' : item.subpath.slice(1)}</span>
          <span aria-hidden="true">·</span>
          <span>{item.kind}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans">{pillarName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans">{groupName}</span>
        </div>

        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          <span className="font-mono text-blue-700 dark:text-blue-400">{item.name}</span>
          <span className="ml-3 text-lg font-semibold text-slate-700 dark:text-slate-300">
            {item.title}
          </span>
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.summary} {item.definition}
        </p>
      </header>

      {/* TypeScript Signature */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Chữ ký TypeScript
        </h2>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-sky-200 dark:border-slate-800">
          {item.syntax.signature}
        </pre>
      </section>

      {/* Parameters Table */}
      {item.syntax.parameters.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Bảng tham số đầu vào
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
                  <th className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Tham số</th>
                  <th className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Kiểu dữ liệu</th>
                  <th className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Bắt buộc</th>
                  <th className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Mô tả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {item.syntax.parameters.map((param) => (
                  <tr key={param.name}>
                    <td className="whitespace-nowrap px-3.5 py-2.5 font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {param.name}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-blue-700 dark:text-blue-400">
                      {param.type}
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-2.5 text-slate-600 dark:text-slate-400">
                      {param.required ? 'Có' : 'Tùy chọn'}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                      {param.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Editable Live MWE Code + 6-Tab Runner */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Chạy thử trực tiếp (Live Sandbox)
        </h2>

        <JsCodeBlock
          code={code}
          defaultCode={item.exampleCode}
          caption={item.exampleCaption}
          isRunning={isRunning}
          onChange={setCode}
          onRun={() => void execute(code)}
          onReset={() => {
            setCode(item.exampleCode);
            void execute(item.exampleCode);
          }}
        />

        <JsLiveRunner result={result} isRunning={isRunning} preferredTab={item.preferredTab} />
      </section>

      {/* Related APIs */}
      {item.relatedApis.length > 0 && (
        <section className="space-y-2 border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            API liên quan
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {item.relatedApis.map((rel) => (
              <button
                key={rel.name}
                type="button"
                disabled={!rel.targetId}
                onClick={() => rel.targetId && onSelectApi(rel.targetId)}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-blue-400 hover:bg-slate-50 disabled:cursor-default dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:bg-slate-800/60"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {rel.name}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {rel.note}
                  </div>
                </div>
                {rel.targetId && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
