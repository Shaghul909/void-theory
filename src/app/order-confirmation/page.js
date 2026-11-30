
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("void-theory-last-order");

      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      }
    } catch (error) {
      console.error("Error loading order:", error);
      setOrder(null);
    }
  }, []);

  if (order === null) {
    return (
      <main className="min-h-screen bg-[#F5EFE7] flex items-center justify-center px-5 text-[#4A100E]">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Order confirmation</h1>

          <p className="text-sm text-[#79564D] mb-6">
            No recent order was found.
          </p>

          <Link
            href="/t-shirts"
            className="inline-block bg-[#4A100E] px-8 py-4 text-xs tracking-widest !text-white"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] px-5 py-16 text-[#4A100E]">
      <div className="mx-auto max-w-3xl">

        {/* ORDER CONFIRMATION HEADER */}

        <div className="mb-10 text-center">
          <p className="mb-4 text-xs tracking-[0.3em]">
            VOID THEORY
          </p>

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#4A100E] text-3xl">
            ✓
          </div>

          <h1 className="mb-3 text-3xl font-medium">
            Thank you for your order!
          </h1>

          <p className="text-sm text-[#79564D]">
            Your order has been received successfully.
          </p>

          <p className="mt-4 text-sm">
            Order number:{" "}
            <strong>{order.orderNumber}</strong>
          </p>
        </div>

        {/* ORDER SUMMARY */}

        <div className="rounded-xl border border-[#D9B99A] bg-[#EEE4D9] p-6 md:p-8">

          <h2 className="mb-6 text-xl font-medium">
            Order summary
          </h2>

          <div className="space-y-6">
            {order.items.map((item, index) => (
              <div
                key={`${item.id}-${item.size}-${index}`}
                className="flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[110px] w-[90px] rounded-lg border border-[#D9B99A] object-cover"
                />

                <div className="flex-1">
                  <h3 className="text-sm font-medium">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs text-[#79564D]">
                    Size: {item.size}
                  </p>

                  <p className="mt-1 text-xs text-[#79564D]">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-2 text-sm">
                    Rs.{" "}
                    {(
                      Number(item.price) *
                      Number(item.quantity)
                    ).toLocaleString("en-PK")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="my-7 border-t border-[#D9B99A]" />

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                Rs. {order.subtotal.toLocaleString("en-PK")}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                Rs. {order.shipping.toLocaleString("en-PK")}
              </span>
            </div>

            <div className="flex justify-between border-t border-[#D9B99A] pt-5 text-base font-semibold">
              <span>Total</span>
              <span>
                Rs. {order.total.toLocaleString("en-PK")}
              </span>
            </div>
          </div>
        </div>

        {/* DELIVERY DETAILS */}

        <div className="mt-6 rounded-xl border border-[#D9B99A] bg-[#EEE4D9] p-6 md:p-8">

          <h2 className="mb-5 text-xl font-medium">
            Delivery details
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <strong>Name:</strong> {order.customer.name}
            </p>

            <p>
              <strong>Email:</strong> {order.customer.email}
            </p>

            <p>
              <strong>Phone:</strong> {order.customer.phone}
            </p>

            <p>
              <strong>Address:</strong> {order.customer.address}
            </p>

            <p>
              <strong>City:</strong> {order.customer.city}
            </p>

            {order.customer.postalCode && (
              <p>
                <strong>Postal code:</strong>{" "}
                {order.customer.postalCode}
              </p>
            )}

            <p>
              <strong>Country:</strong> Pakistan
            </p>
          </div>
        </div>

        {/* PAYMENT METHOD */}

        <div className="mt-6 rounded-xl border border-[#D9B99A] bg-[#EEE4D9] p-6">
          <h2 className="mb-3 text-lg font-medium">
            Payment method
          </h2>

          <p className="text-sm">
            Cash on Delivery (COD)
          </p>

          <p className="mt-2 text-xs text-[#79564D]">
            Payment will be collected when your order is delivered.
          </p>
        </div>

        {/* CONTINUE SHOPPING BUTTON */}

        <div className="mt-8 text-center">
          <Link
            href="/t-shirts"
            className="inline-block bg-[#4A100E] px-10 py-5 text-xs font-semibold tracking-widest !text-white transition hover:bg-[#641B17]"
          >
            CONTINUE SHOPPING
          </Link>
        </div>

      </div>
    </main>
  );
}
