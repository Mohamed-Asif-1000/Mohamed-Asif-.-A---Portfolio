import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-violet-400 text-sm tracking-widest mb-4">
        404
      </p>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
        Page Not Found
      </h1>
      <p className="text-slate-400 mb-8 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-violet-600/30"
      >
        Back to Home
      </Link>
    </main>
  );
}
