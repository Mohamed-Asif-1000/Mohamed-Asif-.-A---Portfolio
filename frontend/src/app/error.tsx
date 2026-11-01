"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-rose-400 text-sm tracking-widest mb-4">
        ERROR
      </p>
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
        Something went wrong
      </h1>
      <p className="text-slate-400 mb-8 max-w-md">
        An unexpected error occurred while loading this page.
      </p>
      <button
        type="button"
        onClick={reset}
        className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-violet-600/30"
      >
        Try again
      </button>
    </main>
  );
}
