import { runInSandbox, type SandboxResult } from "./sandbox";

/**
 * Chạy bài tập (TypeScript hoặc JavaScript) ngay trong trình duyệt:
 * bỏ kiểu bằng sucrase, rồi chạy trong Web Worker để không treo giao diện,
 * tự dừng sau `timeoutMs` nếu code lặp vô hạn.
 *
 * Lưu ý: chỉ bỏ kiểu chứ không kiểm tra kiểu, nên đây là kiểm tra hành vi của code.
 */
export async function runExercise(
  source: string,
  tests: string,
  timeoutMs = 3000,
): Promise<SandboxResult> {
  let code: string;
  try {
    const { transform } = await import("sucrase");
    code = transform(source, { transforms: ["typescript"] }).code;
  } catch (e) {
    return {
      results: [],
      logs: [],
      error: `Lỗi cú pháp: ${e instanceof Error ? e.message : String(e)}`,
    };
  }

  const workerSource = `const run = ${runInSandbox.toString()};
self.onmessage = (e) => { self.postMessage(run(e.data.code, e.data.tests)); };`;
  const url = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));
  const worker = new Worker(url);

  return new Promise<SandboxResult>((resolve) => {
    const finish = (r: SandboxResult) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(r);
    };
    const timer = setTimeout(
      () =>
        finish({
          results: [],
          logs: [],
          error: `Chạy quá ${timeoutMs / 1000} giây. Kiểm tra vòng lặp vô hạn.`,
        }),
      timeoutMs,
    );
    worker.onmessage = (e: MessageEvent<SandboxResult>) => finish(e.data);
    worker.onerror = (e) =>
      finish({ results: [], logs: [], error: e.message || "Lỗi khi chạy code" });
    worker.postMessage({ code, tests });
  });
}
