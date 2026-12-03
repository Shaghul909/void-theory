"use client";

import { useRouter } from "next/navigation";
import { Download, TrendingUp, ShoppingBag, Package, XCircle } from "lucide-react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs tracking-widest text-[#555]">{label}</p>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={16} strokeWidth={2} />
        </div>
      </div>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}

export default function AnalyticsClient({ data, selectedYear, selectedMonth }) {
  const router = useRouter();

  const {
    totalOrders,
    revenue,
    totalItemsSold,
    statusCounts,
    monthlyHistory,
    orders,
  } = data;

  function handleMonthChange(e) {
    const [year, month] = e.target.value.split("-");
    router.push(`/admin/analytics?year=${year}&month=${month}`);
  }

  async function downloadExcel() {
    try {
      // xlsx exports the full module as default in some bundlers, as named in others
      const xlsxModule = await import("xlsx");
      const xlsx = xlsxModule.default ?? xlsxModule;

      const ordersSheet = xlsx.utils.json_to_sheet(
        orders.map((o) => ({
          "Order Number": o.order_number || o.id,
          "Date": new Date(o.created_at).toLocaleDateString("en-PK", {
            day: "numeric", month: "long", year: "numeric",
          }),
          "Customer": o.customer_name || "",
          "Phone": o.customer_phone || "",
          "City": o.city || "",
          "Status": o.status,
          "Total (Rs.)": o.total,
        }))
      );

      const summarySheet = xlsx.utils.json_to_sheet([
        { Metric: "Month", Value: `${MONTHS[selectedMonth - 1]} ${selectedYear}` },
        { Metric: "", Value: "" },
        { Metric: "Total Orders", Value: totalOrders },
        { Metric: "Revenue (Rs.)", Value: revenue },
        { Metric: "Items Sold", Value: totalItemsSold },
        { Metric: "", Value: "" },
        { Metric: "Pending", Value: statusCounts.Pending },
        { Metric: "Confirmed", Value: statusCounts.Confirmed },
        { Metric: "Processing", Value: statusCounts.Processing },
        { Metric: "Shipped", Value: statusCounts.Shipped },
        { Metric: "Delivered", Value: statusCounts.Delivered },
        { Metric: "Cancelled", Value: statusCounts.Cancelled },
      ]);

      const workbook = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(workbook, summarySheet, "Summary");
      xlsx.utils.book_append_sheet(workbook, ordersSheet, "Orders");

      const monthLabel = `${MONTHS[selectedMonth - 1]}-${selectedYear}`;
      xlsx.writeFile(workbook, `VOID-THEORY-${monthLabel}.xlsx`);

    } catch (err) {
      console.error("Excel export error:", err);
      alert(`Export failed: ${err.message}`);
    }
  }

  const monthValue = `${selectedYear}-${String(selectedMonth).padStart(2, "0")}`;

  return (
    <>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Analytics</h1>
          <p className="mt-1 text-sm text-[#666]">
            {MONTHS[selectedMonth - 1]} {selectedYear}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Month picker */}
          <input
            type="month"
            value={monthValue}
            onChange={handleMonthChange}
            max={`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`}
            className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-2 text-sm text-white outline-none focus:border-[#D9B99A] transition"
          />

          {/* Excel download */}
          <button
            onClick={downloadExcel}
            className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] px-4 py-2 text-sm text-[#888] transition hover:border-[#D9B99A] hover:text-white"
          >
            <Download size={15} />
            Export Excel
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="TOTAL REVENUE"
          value={`Rs. ${revenue.toLocaleString("en-PK")}`}
          icon={TrendingUp}
          color="bg-[#D9B99A]/10 text-[#D9B99A]"
        />
        <StatCard
          label="TOTAL ORDERS"
          value={totalOrders}
          icon={ShoppingBag}
          color="bg-blue-900/30 text-blue-400"
        />
        <StatCard
          label="ITEMS SOLD"
          value={totalItemsSold}
          icon={Package}
          color="bg-purple-900/30 text-purple-400"
        />
        <StatCard
          label="CANCELLED"
          value={statusCounts.Cancelled}
          icon={XCircle}
          color="bg-red-900/30 text-red-400"
        />
      </div>

      {/* Order status breakdown */}
      <div className="mb-8 rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
        <h2 className="mb-6 font-semibold">Order status breakdown</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div
              key={status}
              className="rounded-lg border border-[#1f1f1f] bg-[#0F0F0F] p-4 text-center"
            >
              <p className="text-2xl font-semibold">{count}</p>
              <p className="mt-1 text-xs text-[#555]">{status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly history table */}
      <div className="rounded-xl border border-[#1f1f1f]">
        <div className="border-b border-[#1f1f1f] bg-[#141414] px-6 py-4">
          <h2 className="font-semibold">Monthly history</h2>
        </div>

        {monthlyHistory.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#555]">
            No orders yet.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1a] bg-[#141414]">
                <th className="px-6 py-3 text-left text-xs font-medium tracking-widest text-[#555]">
                  MONTH
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-widest text-[#555]">
                  ORDERS
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-widest text-[#555]">
                  REVENUE
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-widest text-[#555]">
                  CANCELLED
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1a1a1a]">
              {monthlyHistory.map((row) => {
                const [y, m] = row.month.split("-");
                const label = `${MONTHS[parseInt(m) - 1]} ${y}`;
                const isCurrent =
                  parseInt(y) === selectedYear &&
                  parseInt(m) === selectedMonth;

                return (
                  <tr
                    key={row.month}
                    className={`transition ${
                      isCurrent ? "bg-[#D9B99A]/5" : "bg-[#111] hover:bg-[#161616]"
                    }`}
                  >
                    <td className="px-6 py-4 font-medium">
                      {label}
                      {isCurrent && (
                        <span className="ml-2 rounded-full bg-[#D9B99A]/20 px-2 py-0.5 text-[10px] text-[#D9B99A]">
                          selected
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">{row.orders}</td>
                    <td className="px-6 py-4 font-medium">
                      Rs. {row.revenue.toLocaleString("en-PK")}
                    </td>
                    <td className="px-6 py-4 text-red-400">{row.cancelled}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
