import type { ReactNode } from "react";
import { MobileNav } from "../../components/MobileNav";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-2xl px-4 pb-24 pt-6">
        <header className="mb-6 flex items-center justify-between">
          <div className="text-sm font-semibold">Braeden Study OS</div>
          <form action="/logout" method="post">
            <button className="rounded-lg border border-zinc-200 px-3 py-2 text-sm">
              Logout
            </button>
          </form>
        </header>
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
