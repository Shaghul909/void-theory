import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AnalyticsClient from "./AnalyticsClient";

export const dynamic = "force-dynamic";

async function getAnalyticsData(year, month) {
  // Build date range for the selected month
  const startDate = new Date(year, month - 1, 1).toISOString();
  const endDate = new Date(year, month, 1).toISOString();

  const [ordersResult, itemsResult, allOrdersResult] = await Promise.all([
    // Orders in selected month
    supabaseAdmin
      .from("orders")
      .select("id, order_number, customer_name, customer_phone, city, total, status, created_at")
      .gte("created_at", startDate)
      .lt("created_at", endDate),

    // Items sold in selected month (via order_items joined with orders)
    supabaseAdmin
      .from("order_items")
      .select("quantity, unit_price, order_id, orders!inner(created_at, status)")
      .gte("orders.created_at", startDate)
      .lt("orders.created_at", endDate)
      .neq("orders.status", "Cancelled"),

    // All orders grouped by month for history (last 12 months)
    supabaseAdmin
      .from("orders")
      .select("total, status, created_at")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  const orders = ordersResult.data || [];
  const items = itemsResult.data || [];
  const allOrders = allOrdersResult.data || [];

  // Current month stats
  const totalOrders = orders.length;
  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const totalItemsSold = items.reduce((sum, i) => sum + i.quantity, 0);

  const statusCounts = {
    Pending: 0,
    Confirmed: 0,
    Processing: 0,
    Shipped: 0,
    Delivered: 0,
    Cancelled: 0,
  };
  orders.forEach((o) => {
    if (statusCounts[o.status] !== undefined) statusCounts[o.status]++;
  });

  // Monthly history — group all orders by year-month
  const historyMap = {};
  allOrders.forEach((order) => {
    const d = new Date(order.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

    if (!historyMap[key]) {
      historyMap[key] = { month: key, orders: 0, revenue: 0, cancelled: 0 };
    }

    historyMap[key].orders++;
    if (order.status !== "Cancelled") historyMap[key].revenue += order.total;
    if (order.status === "Cancelled") historyMap[key].cancelled++;
  });

  const monthlyHistory = Object.values(historyMap).sort((a, b) =>
    b.month.localeCompare(a.month)
  );

  return {
    totalOrders,
    revenue,
    totalItemsSold,
    statusCounts,
    monthlyHistory,
    orders, // For Excel export of current month
  };
}

export default async function AnalyticsPage({ searchParams }) {
  const params = await searchParams;
  const now = new Date();
  const year = parseInt(params.year) || now.getFullYear();
  const month = parseInt(params.month) || now.getMonth() + 1;

  const data = await getAnalyticsData(year, month);

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <AnalyticsClient
          data={data}
          selectedYear={year}
          selectedMonth={month}
        />
      </main>
    </div>
  );
}
