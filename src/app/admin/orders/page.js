import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import OrdersTable from "./OrdersTable";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS = [
  "All",
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const STATUS_COLORS = {
  Pending:    "bg-yellow-900/40 text-yellow-400 border-yellow-800",
  Confirmed:  "bg-blue-900/40 text-blue-400 border-blue-800",
  Processing: "bg-purple-900/40 text-purple-400 border-purple-800",
  Shipped:    "bg-cyan-900/40 text-cyan-400 border-cyan-800",
  Delivered:  "bg-green-900/40 text-green-400 border-green-800",
  Cancelled:  "bg-red-900/40 text-red-400 border-red-800",
};

async function getOrders(status) {
  let query = supabaseAdmin
    .from("orders")
    .select("id, order_number, customer_name, customer_phone, city, total, status, created_at")
    .order("created_at", { ascending: false });

  if (status && status !== "All") {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching orders:", error.message);
    return [];
  }

  return data;
}

export default async function OrdersPage({ searchParams }) {
  const params = await searchParams;
  const activeStatus = params.status || "All";
  const orders = await getOrders(activeStatus);

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Orders</h1>
            <p className="mt-1 text-sm text-[#666]">
              {orders.length} {activeStatus !== "All" ? activeStatus.toLowerCase() : ""} orders
            </p>
          </div>
        </div>

        {/* Status filter tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((status) => (
            <Link
              key={status}
              href={`/admin/orders?status=${status}`}
              className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition ${
                activeStatus === status
                  ? "bg-[#D9B99A] text-[#0F0F0F]"
                  : "border border-[#2a2a2a] text-[#888] hover:border-[#D9B99A] hover:text-white"
              }`}
            >
              {status}
            </Link>
          ))}
        </div>

        {/* Orders table */}
        {orders.length === 0 ? (
          <div className="rounded-xl border border-[#1f1f1f] py-20 text-center text-sm text-[#555]">
            No {activeStatus !== "All" ? activeStatus.toLowerCase() : ""} orders found.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#1f1f1f]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1f1f1f] bg-[#141414]">
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    ORDER
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    CUSTOMER
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    CITY
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    TOTAL
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    STATUS
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                    DATE
                  </th>
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="bg-[#111] transition hover:bg-[#161616]"
                  >
                    <td className="px-5 py-4 font-mono text-xs text-[#D9B99A]">
                      {order.order_number}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium">{order.customer_name}</p>
                      <p className="text-xs text-[#666]">{order.customer_phone}</p>
                    </td>
                    <td className="px-5 py-4 text-[#999]">
                      {order.city}
                    </td>
                    <td className="px-5 py-4 font-medium">
                      Rs. {order.total.toLocaleString("en-PK")}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wider ${
                          STATUS_COLORS[order.status] || "bg-[#1a1a1a] text-[#888]"
                        }`}
                      >
                        {order.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#666]">
                      {new Date(order.created_at).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="rounded-lg border border-[#2a2a2a] px-3 py-1.5 text-xs text-[#888] transition hover:border-[#D9B99A] hover:text-white"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>
    </div>
  );
}
