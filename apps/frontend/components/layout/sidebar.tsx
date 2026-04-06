"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNavigation } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="border-b border-slate-200 px-6 py-5">
        <Link href="/" className="block">
          <div className="text-sm font-medium tracking-wide text-slate-500">
            AI SEO SaaS
          </div>
          <div className="mt-1 text-lg font-semibold text-slate-950">
            Content Studio
          </div>
        </Link>
      </div>

      <div className="flex-1 px-4 py-6">
        <nav className="space-y-1">
          {dashboardNavigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-900">MVP shell</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Тут пізніше можна додати тариф, usage та CTA на upgrade.
          </p>
        </div>
      </div>
    </aside>
  );
}