import Link from "next/link";

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 py-3 text-sm font-medium text-zinc-600">
        <Link href="/app" className="text-zinc-900">
          Home
        </Link>
        <Link href="/app/tasks" className="text-zinc-600">
          Tasks
        </Link>
        <span className="text-zinc-400">Files</span>
      </div>
    </nav>
  );
}
