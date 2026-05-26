import { Logo } from "@/components/brand/logo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030712]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row lg:px-8">
        <Logo href="#" iconSize={32} />
        <p className="text-center text-sm text-slate-500">
          AI Product Lab · Building software with AI-assisted development
        </p>
        <p className="text-sm text-slate-600">
          © {new Date().getFullYear()} Auxora Technologies
        </p>
      </div>
    </footer>
  );
}
