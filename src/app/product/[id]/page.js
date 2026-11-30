
import { Suspense } from "react";
import ProductDetails from "./ProductDetails";

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5EFE7]" />
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}
