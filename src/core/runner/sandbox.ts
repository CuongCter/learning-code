/**
 * Chạy code JavaScript của người học cùng đoạn test.
 *
 * Hàm này phải TỰ ĐỦ (không tham chiếu biến ngoài, không import) vì sẽ được
 * chuyển thành chuỗi và chạy trong Web Worker (xem run.ts). Cũng nhờ vậy test được trong Node.
 */
export interface TestResult {
  name: string;
  ok: boolean;
  error?: string;
}

export interface SandboxResult {
  results: TestResult[];
  logs: string[];
  /** Lỗi cú pháp hoặc lỗi chạy ngoài các test */
  error?: string;
}

export function runInSandbox(code: string, tests: string): SandboxResult {
  const logs: string[] = [];
  const results: TestResult[] = [];

  const fmt = (args: unknown[]) =>
    args
      .map((x) => {
        if (typeof x === "string") return x;
        try {
          return JSON.stringify(x);
        } catch {
          return String(x);
        }
      })
      .join(" ");

  const fakeConsole = {
    log: (...a: unknown[]) => logs.push(fmt(a)),
    info: (...a: unknown[]) => logs.push(fmt(a)),
    warn: (...a: unknown[]) => logs.push(fmt(a)),
    error: (...a: unknown[]) => logs.push(fmt(a)),
  };

  const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

  function assert(cond: unknown, msg?: string) {
    if (!cond) throw new Error(msg || "Kết quả không đúng");
  }

  function test(name: string, fn: () => void) {
    try {
      fn();
      results.push({ name, ok: true });
    } catch (e) {
      results.push({ name, ok: false, error: message(e) });
    }
  }

  try {
    // Code người học và test nằm chung một phạm vi để test gọi được hàm của người học.
    new Function("console", "assert", "test", code + "\n" + tests)(fakeConsole, assert, test);
  } catch (e) {
    return { results, logs, error: message(e) };
  }
  return { results, logs };
}
