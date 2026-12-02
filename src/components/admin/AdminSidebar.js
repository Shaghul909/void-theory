"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  BarChart3,
  LogOut,
} from "lucide-react";

const navLinks = [
  { href: "/admin/orders",    label: "Orders",    icon: ShoppingBag },
  { href: "/admin/products",  label: "Products",  icon: Package },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    // Clear auth cookies
    document.cookie = "sb-access-token=; path=/; max-age=0";
    document.cookie = "sb-refresh-token=; path=/; max-age=0";
    router.push("/admin/login");
  }

  return (
    <aside className="flex h-screen w-56 shrink-0 flex-col border-r border-[#1f1f1f] bg-[#0F0F0F]">

      {/* Brand */}
      <div className="border-b border-[#1f1f1f] px-6 py-6">
        <p className="text-[10px] tracking-[0.3em] text-[#555]">
          VOID THEORY
        </p>
        <p className="mt-1 text-sm font-semibold tracking-widest">
          ADMIN
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href || pathname.startsWith(href + "/");

          return (
            <Link
              key={href}
              href={href}
              className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-[#1a1a1a] text-[#D9B99A]"
                  : "text-[#888] hover:bg-[#1a1a1a] hover:text-white"
              }`}
            >
              <Icon size={17} strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-[#1f1f1f] p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#888] transition hover:bg-[#1a1a1a] hover:text-red-400"
        >
          <LogOut size={17} strokeWidth={1.8} />
          Sign out
        </button>
      </div>

    </aside>
  );
}
