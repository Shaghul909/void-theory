"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/authContext";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

const STATUS_COLORS = {
  Pending:    "text-yellow-700 bg-yellow-50 border-yellow-200",
  Confirmed:  "text-blue-700 bg-blue-50 border-blue-200",
  Processing: "text-purple-700 bg-purple-50 border-purple-200",
  Shipped:    "text-cyan-700 bg-cyan-50 border-cyan-200",
  Delivered:  "text-green-700 bg-green-50 border-green-200",
  Cancelled:  "text-red-700 bg-red-50 border-red-200",
};

function AccountDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isWelcome = searchParams.get("welcome") === "1";

  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/account/login?next=/account");
      return;
    }

    async function loadData() {
      const [profileResult, ordersResult] = await Promise.all([
        supabase.from("customers").select("*").eq("id", user.id).single(),
        // Fetch orders linked to this customer's email
        fetch(`/api/account/orders`).then((r) => r.json()),
      ]);

      setProfile(profileResult.data);
      setOrders(ordersResult.orders || []);
      setLoadingData(false);
    }

    loadData();
  }, [user, authLoading, router]);

  if (authLoading || loadingData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5EFE7]">
        <Loader2 size={24} className="animate-spin text-[#4A100E]" />
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-[1000px] px-6 py-16 md:px-12">

        {isWelcome && (
          <div className="mb-8 rounded-xl border border-[#D9B99A] bg-[#EDE2D6] px-5 py-4 text-sm text-[#4A100E]">
            Account created. Welcome to VOID THEORY.
          </div>
        )}

        <p className="mb-2 text-xs tracking-[0.3em] text-[#98766A]">YOUR ACCOUNT</p>
        <h1 className="mb-10 text-4xl">
          {profile?.full_name ? profile.full_name.split(" ")[0] : "Welcome"}.
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">

          {/* Orders */}
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-[#98766A]">ORDER HISTORY</p>

            {orders.length === 0 ? (
              <div className="rounded-xl border border-[#D9B99A] py-16 text-center">
                <p className="text-sm text-[#79564D]">No orders yet.</p>
                <Link
                  href="/t-shirts"
                  className="mt-5 inline-block bg-[#4A100E] px-8 py-3 text-xs tracking-widest text-white transition hover:bg-[#67231E]"
                >
                  SHOP NOW
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-[#D9B99A] bg-white p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-sm font-bold text-[#4A100E]">
                          {order.order_number}
                        </p>
                        <p className="mt-1 text-xs text-[#98766A]">
                          {new Date(order.created_at).toLocaleDateString("en-PK", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>

                      <div className="text-right">
                        <span
                          className={`inline-block rounded-full border px-3 py-1 text-[10px] font-semibold tracking-wider ${
                            STATUS_COLORS[order.status] || "text-[#4A100E] bg-[#EDE2D6] border-[#D9B99A]"
                          }`}
                        >
                          {order.status.toUpperCase()}
                        </span>
                        <p className="mt-2 text-sm font-semibold">
                          Rs. {order.total.toLocaleString("en-PK")}
                        </p>
                      </div>
                    </div>

                    {order.order_items?.length > 0 && (
                      <div className="mt-4 border-t border-[#EDE2D6] pt-4 space-y-2">
                        {order.order_items.map((item, i) => (
                          <p key={i} className="text-xs text-[#79564D]">
                            {item.product_name} — Size {item.size} · Qty {item.quantity}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="space-y-5">
            <div className="rounded-xl border border-[#D9B99A] bg-white p-6">
              <p className="mb-4 text-xs tracking-[0.3em] text-[#98766A]">PROFILE</p>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-[10px] tracking-widest text-[#98766A]">NAME</p>
                  <p className="mt-0.5">{profile?.full_name || "Not set"}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-widests text-[#98766A]">EMAIL</p>
                  <p className="mt-0.5">{user.email}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-[#98766A]">PHONE</p>
                  <p className="mt-0.5">{profile?.phone || "Not set"}</p>
                </div>
              </div>

              <Link
                href="/account/profile"
                className="mt-5 block w-full border border-[#4A100E] py-2.5 text-center text-xs tracking-widest transition hover:bg-[#4A100E] hover:text-white"
              >
                EDIT PROFILE
              </Link>
            </div>

            <button
              onClick={async () => {
                await supabase.auth.signOut();
                router.push("/");
                router.refresh();
              }}
              className="w-full border border-[#D9B99A] py-3 text-xs tracking-widest text-[#79564D] transition hover:border-[#4A100E] hover:text-[#4A100E]"
            >
              SIGN OUT
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5EFE7]" />}>
      <AccountDashboard />
    </Suspense>
  );
}
