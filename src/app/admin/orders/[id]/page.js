import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderStatusUpdater from "./OrderStatusUpdater";

export const dynamic = "force-dynamic";

const STATUS_COLORS = {
  Pending:    "bg-yellow-900/40 text-yellow-400 border-yellow-800",
  Confirmed:  "bg-blue-900/40 text-blue-400 border-blue-800",
  Processing: "bg-purple-900/40 text-purple-400 border-purple-800",
  Shipped:    "bg-cyan-900/40 text-cyan-400 border-cyan-800",
  Delivered:  "bg-green-900/40 text-green-400 border-green-800",
  Cancelled:  "bg-red-900/40 text-red-400 border-red-800",
};

async function getOrder(id) {
  const [orderResult, itemsResult] = await Promise.all([
    supabaseAdmin
      .from("orders")
      .select("*")
      .eq("id", id)
      .single(),

    supabaseAdmin
      .from("order_items")
      .select("*")
      .eq("order_id", id),
  ]);

  if (orderResult.error || !orderResult.data) return null;

  return {
    order: orderResult.data,
    items: itemsResult.data || [],
  };
}

export default async function OrderDetailPage({ params }) {
  const { id } = await params;
  const result = await getOrder(id);

  if (!result) notFound();

  const { order, items } = result;

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">

        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Link
            href="/admin/orders"
            className="text-xs text-[#555] hover:text-white"
          >
            ← Orders
          </Link>

          <span className="text-[#333]">/</span>

          <span className="font-mono text-sm text-[#D9B99A]">
            {order.order_number}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">

          {/* LEFT */}
          <div className="space-y-6">

            {/* Order items */}
            <div className="rounded-xl border border-[#1f1f1f] bg-[#111]">
              <div className="border-b border-[#1f1f1f] px-6 py-4">
                <h2 className="font-semibold">Items ordered</h2>
              </div>

              <div className="divide-y divide-[#1a1a1a]">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="font-medium">{item.product_name}</p>
                      <p className="mt-1 text-xs text-[#666]">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">
                      Rs. {(item.unit_price * item.quantity).toLocaleString("en-PK")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-[#1f1f1f] px-6 py-4 space-y-3 text-sm">
                <div className="flex justify-between text-[#888]">
                  <span>Subtotal</span>
                  <span>Rs. {order.subtotal.toLocaleString("en-PK")}</span>
                </div>
                <div className="flex justify-between text-[#888]">
                  <span>Shipping</span>
                  <span>Rs. {order.shipping.toLocaleString("en-PK")}</span>
                </div>
                <div className="flex justify-between font-semibold pt-3 border-t border-[#1f1f1f]">
                  <span>Total</span>
                  <span>Rs. {order.total.toLocaleString("en-PK")}</span>
                </div>
              </div>
            </div>

            {/* Customer info */}
            <div className="rounded-xl border border-[#1f1f1f] bg-[#111]">
              <div className="border-b border-[#1f1f1f] px-6 py-4">
                <h2 className="font-semibold">Customer details</h2>
              </div>

              <div className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs tracking-widest text-[#555]">NAME</p>
                  <p className="mt-1">{order.customer_name}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-[#555]">PHONE</p>
                  <p className="mt-1">{order.customer_phone}</p>
                </div>
                {order.customer_email && (
                  <div>
                    <p className="text-xs tracking-widest text-[#555]">EMAIL</p>
                    <p className="mt-1">{order.customer_email}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs tracking-widest text-[#555]">CITY</p>
                  <p className="mt-1">{order.city}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs tracking-widest text-[#555]">ADDRESS</p>
                  <p className="mt-1">{order.address}</p>
                </div>
                {order.postal_code && (
                  <div>
                    <p className="text-xs tracking-widest text-[#555]">POSTAL CODE</p>
                    <p className="mt-1">{order.postal_code}</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="space-y-6">

            {/* Order meta */}
            <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
              <h2 className="mb-5 font-semibold">Order info</h2>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs tracking-widest text-[#555]">ORDER NUMBER</p>
                  <p className="mt-1 font-mono text-[#D9B99A]">{order.order_number}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-[#555]">DATE</p>
                  <p className="mt-1">
                    {new Date(order.created_at).toLocaleDateString("en-PK", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-[#555]">PAYMENT</p>
                  <p className="mt-1">{order.payment_method}</p>
                </div>
                <div>
                  <p className="mb-2 text-xs tracking-widest text-[#555]">STATUS</p>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wider ${
                      STATUS_COLORS[order.status] || "bg-[#1a1a1a] text-[#888]"
                    }`}
                  >
                    {order.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Status updater */}
            <OrderStatusUpdater
              orderId={order.id}
              currentStatus={order.status}
            />

          </div>
        </div>
      </main>
    </div>
  );
}
