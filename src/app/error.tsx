"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Never display raw stack traces or sensitive environment details to end users.
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card-base max-w-md rounded-2xl p-8 text-center">
        <p className="text-sm font-semibold text-[var(--brand-accent)]">GlobalLingo AI</p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
          問題が発生しました / Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          画面の表示中に一時的なエラーが発生しました。再読み込みしても解決しない場合は、少し時間をおいてお試しください。
        </p>
        <button
          type="button"
          onClick={reset}
          className="brand-gradient-bg mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
        >
          再試行 / Try again
        </button>
      </div>
    </main>
  );
}
