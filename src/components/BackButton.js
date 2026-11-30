
"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ href = "/" }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(href)}
      className="inline-flex items-center gap-2 rounded-full border border-[#4A100E] bg-transparent px-6 py-3 text-xs font-medium tracking-widest text-[#4A100E] transition-all duration-300 hover:bg-[#D9B99A]"
    >
      <ArrowLeft size={15} />
      GO BACK
    </button>
  );
}
