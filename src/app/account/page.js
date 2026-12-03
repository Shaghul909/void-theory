"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/authContext";
import { Loader2 } from "lucide-react";

// Brand-consistent status colors
const STATUS_STYLES = {
  Pending:    { bg: "#FDF6EC", color: "#8B5E20", border: "#E8C98A" },
  Confirmed:  { bg: "#EEF3FB", color: "#1A3D7A", border: "#A8C4E8" },
  Processing: { bg: "#F3EEF9", color: "#5A1A8A", border: "#C4A8E8" },
  Shipped:    { bg: "#F7F1E8", color: "#3D1010", border: "var(--beige)" },
  Delivered:  { bg: "#EDF5EE", color: "#1A5C2A", border: "#A8D4AE" },
  Cancelled:  { bg: "#FDF0F0", color: "#7A1A1A", border: "#E8A8A8" },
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
    if (!user) { router.push("/account/login?next=/account"); return; }

    async function loadData() {
      const [profileResult, ordersResult] = await Promise.all([
        supabase.from("customers").select("*").eq("id", user.id).single(),
        fetch("/api/account/orders").then((r) => r.json()),
      ]);
      setProfile(profileResult.data);
      setOrders(ordersResult.orders || []);
      setLoadingData(false);
    }

    loadData();
  }, [user, authLoading, router]);

  if (authLoading || loadingData) {
    return (
      <main style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Loader2 size={22} className="animate-spin" style={{ color: "var(--burgundy-dark)" }} />
      </main>
    );
  }

  if (!user) return null;

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--burgundy-dark)" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "64px 6% 80px" }}>

        {isWelcome && (
          <div style={{ marginBottom: "32px", padding: "14px 20px", border: "1px solid var(--beige)", background: "var(--warm-cream)", fontSize: "13px" }}>
            Account created. Welcome to VOID THEORY.
          </div>
        )}

        <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "10px" }}>YOUR ACCOUNT</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 400, margin: "0 0 48px", lineHeight: 1.05 }}>
          {profile?.full_name ? profile.full_name.split(" ")[0] : "Welcome"}.
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "40px" }} className="account-grid">

          {/* Orders */}
          <div>
            <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "20px" }}>ORDER HISTORY</p>

            {orders.length === 0 ? (
              <div style={{ border: "1px solid var(--beige-light)", padding: "60px 20px", textAlign: "center" }}>
                <p style={{ fontSize: "14px", color: "#79564D", marginBottom: "24px" }}>No orders yet.</p>
                <Link href="/t-shirts" style={{
                  display: "inline-block", background: "var(--burgundy-dark)", color: "var(--cream)",
                  padding: "14px 32px", fontSize: "10px", letterSpacing: "0.2em", fontWeight: 600,
                }}>
                  SHOP NOW
                </Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {orders.map((order) => {
                  const statusStyle = STATUS_STYLES[order.status] || STATUS_STYLES.Pending;
                  return (
                    <div key={order.id} style={{ border: "1px solid var(--beige-light)", padding: "20px", background: "white" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                        <div>
                          <p style={{ fontFamily: "monospace", fontSize: "13px", fontWeight: 700, margin: "0 0 4px" }}>
                            {order.order_number}
                          </p>
                          <p style={{ fontSize: "11px", color: "#98766A", margin: 0 }}>
                            {new Date(order.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" })}
                          </p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{
                            display: "inline-block", padding: "4px 12px", fontSize: "9px", fontWeight: 600,
                            letterSpacing: "0.14em", border: `1px solid ${statusStyle.border}`,
                            background: statusStyle.bg, color: statusStyle.color,
                          }}>
                            {order.status.toUpperCase()}
                          </span>
                          <p style={{ fontSize: "13px", fontWeight: 600, margin: "6px 0 0" }}>
                            Rs. {order.total.toLocaleString("en-PK")}
                          </p>
                        </div>
                      </div>
                      {order.order_items?.length > 0 && (
                        <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--beige-light)" }}>
                          {order.order_items.map((item, i) => (
                            <p key={i} style={{ fontSize: "12px", color: "#79564D", margin: "0 0 4px" }}>
                              {item.product_name} — Size {item.size} · Qty {item.quantity}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Profile sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ border: "1px solid var(--beige-light)", padding: "24px", background: "white" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "20px" }}>PROFILE</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                {[
                  ["NAME", profile?.full_name || "Not set"],
                  ["EMAIL", user.email],
                  ["PHONE", profile?.phone || "Not set"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p style={{ fontSize: "9px", letterSpacing: "0.18em", color: "#98766A", margin: "0 0 3px" }}>{label}</p>
                    <p style={{ fontSize: "13px", margin: 0 }}>{value}</p>
                  </div>
                ))}
              </div>
              <Link href="/account/profile" style={{
                display: "block", textAlign: "center", border: "1px solid var(--burgundy-dark)",
                padding: "11px", fontSize: "9px", letterSpacing: "0.18em", fontWeight: 600,
                transition: "all 0.2s",
              }}>
                EDIT PROFILE
              </Link>
            </div>

            <button
              onClick={async () => { await supabase.auth.signOut(); router.push("/"); router.refresh(); }}
              style={{
                width: "100%", border: "1px solid var(--beige-light)", padding: "14px",
                fontSize: "9px", letterSpacing: "0.18em", color: "#79564D",
                background: "none", cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600, transition: "all 0.2s",
              }}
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
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--cream)" }} />}>
      <AccountDashboard />
    </Suspense>
  );
}
