import AdminSidebar from "@/components/admin/AdminSidebar";
import NewProductForm from "./NewProductForm";

export default function NewProductPage() {
  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <NewProductForm />
      </main>
    </div>
  );
}
