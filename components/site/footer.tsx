import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030712]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10">
            <span className="text-xs font-bold text-cyan-400">A</span>
          </div>
          <span className="text-sm font-medium text-slate-300">
            Auxora Technologies
          </span>
        </div>
        <p className="text-center text-sm text-slate-500">
          AI Product Lab · Building software ventures for the future
        </p>
        <p className="text-sm text-slate-600">
          © {new Date().getFullYear()} Auxora Technologies
        </p>
      </div>
    </footer>
  );
}
