
import Link from "next/link";
import BackButton from "@/components/BackButton";

const products = [
  {
    id: "memories",
    name: "Currency of Memories Hoodie",
    price: "Rs. 2,899",
    image: "/images/memories-front.png",
    category: "HOODIE COLLECTION",
  },
  {
    id: "grey-fleece",
    name: "Grey Fleece Hoodie",
    price: "Rs. 2,499",
    image: "/images/grey-fleece-front.png",
    category: "HOODIE COLLECTION",
  },
];

export default function HoodiesPage() {
  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-[1450px] px-6 py-12 md:px-12 lg:px-16">

        {/* BACK BUTTON */}

        <div className="mb-8">
          <BackButton href="/" />
        </div>

        {/* COLLECTION HEADING */}

        <div className="mb-12">
          <p className="mb-4 text-xs tracking-[0.3em] text-[#98766A]">
            VOID THEORY / COLLECTION
          </p>

          <h1 className="text-5xl md:text-7xl">
            Hoodies<span className="text-[#A98270]">.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#79564D]">
            Comfort, creativity and expression. Explore our latest
            hoodies from the VOID THEORY collection.
          </p>
        </div>

        {/* PRODUCT COUNT */}

        <div className="mb-8 flex items-center justify-between border-b border-[#DCCFC2] pb-4">
          <p className="text-xs tracking-widest">
            {products.length} PRODUCTS
          </p>

          <p className="text-xs tracking-widest">
            HOODIE COLLECTION
          </p>
        </div>

        {/* PRODUCT GRID */}

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <Link
              href={`/product/${product.id}`}
              key={product.id}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DED2]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute bottom-4 left-4 bg-[#F5EFE7] px-4 py-2 text-[10px] tracking-widest">
                  VIEW PRODUCT →
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-[10px] tracking-[0.2em] text-[#98766A]">
                    {product.category}
                  </p>

                  <h2 className="text-base">
                    {product.name}
                  </h2>
                </div>

                <p className="whitespace-nowrap text-sm">
                  {product.price}
                </p>
              </div>
            </Link>
          ))}

        </div>
      </section>
    </main>
  );
}
