import { executeSandboxCode } from './sandboxCore';

interface WorkerRequest {
  readonly id: number;
  readonly code: string;
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, code } = event.data;
  const result = await executeSandboxCode(code);
  self.postMessage({ id, result });
};
