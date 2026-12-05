import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sendOrderConfirmation } from "@/lib/email";

const SHIPPING_CHARGE = 300;
const VALID_SIZES = ["S", "M", "L", "XL"];

/**
 * POST /api/orders
 * ...
 */
export async function POST(request) {
  // Basic origin check — reject requests from unknown origins
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const allowedOrigins = [
    `http://localhost:3000`,
    `http://localhost:3001`,
    `http://localhost:3002`,
    `http://localhost:3003`,
    `http://localhost:3004`,
    `https://voidtheory.com`,
    `https://www.voidtheory.com`,
    `https://void-theory-ten.vercel.app`,
    `https://shopvoidtheory.com`,
    `https://www.shopvoidtheory.com`,
  ];

  // In production, enforce origin. In development, allow localhost.
  if (
    process.env.NODE_ENV === "production" &&
    origin &&
    !allowedOrigins.includes(origin)
  ) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }

  let body;

  // ── 1. Parse request body ──────────────────────────────────
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { customer, items } = body;

  // ── 2. Validate customer fields ───────────────────────────
  if (!customer || typeof customer !== "object") {
    return Response.json(
      { error: "Customer information is required." },
      { status: 400 }
    );
  }

  const name = customer.name?.trim();
  const email = customer.email?.trim() || null;
  const phone = customer.phone?.replace(/[\s-]/g, "");
  const address = customer.address?.trim();
  const city = customer.city?.trim();
  const postalCode = customer.postalCode?.trim() || null;

  if (!name) {
    return Response.json({ error: "Full name is required." }, { status: 400 });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (!phone || !/^(03\d{9}|\+?923\d{9}|00923\d{9})$/.test(phone)) {
    return Response.json(
      { error: "A valid Pakistani mobile number is required." },
      { status: 400 }
    );
  }

  if (!address) {
    return Response.json({ error: "Delivery address is required." }, { status: 400 });
  }

  if (!city) {
    return Response.json({ error: "City is required." }, { status: 400 });
  }

  // ── 3. Validate cart items ────────────────────────────────
  if (!Array.isArray(items) || items.length === 0) {
    return Response.json(
      { error: "Your cart is empty." },
      { status: 400 }
    );
  }

  for (const item of items) {
    if (!item.id || typeof item.id !== "string") {
      return Response.json({ error: "Invalid cart item." }, { status: 400 });
    }

    if (!VALID_SIZES.includes(item.size)) {
      return Response.json(
        { error: `Invalid size "${item.size}" for product ${item.id}.` },
        { status: 400 }
      );
    }

    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty < 1) {
      return Response.json(
        { error: `Invalid quantity for ${item.id}.` },
        { status: 400 }
      );
    }
  }

  // ── 4. Verify products & prices from DB ──────────────────
  // Fetch all product slugs referenced in cart in one query
  const slugs = [...new Set(items.map((i) => i.id))];

  const { data: dbProducts, error: productsError } = await supabaseAdmin
    .from("products")
    .select("id, slug, name, price")
    .in("slug", slugs)
    .eq("is_active", true);

  if (productsError) {
    console.error("DB error fetching products:", productsError.message);
    return Response.json(
      { error: "Failed to verify products. Please try again." },
      { status: 500 }
    );
  }

  // Index DB products by slug for fast lookup
  const dbProductMap = {};
  (dbProducts || []).forEach((p) => { dbProductMap[p.slug] = p; });

  // Check every cart item against DB
  for (const item of items) {
    const dbProduct = dbProductMap[item.id];

    if (!dbProduct) {
      return Response.json(
        { error: `Product "${item.id}" is no longer available.` },
        { status: 400 }
      );
    }

    // Server-side price validation — reject if cart price doesn't match DB
    if (Number(item.price) !== dbProduct.price) {
      return Response.json(
        {
          error: `The price for "${dbProduct.name}" has changed. Please refresh your cart and try again.`,
        },
        { status: 400 }
      );
    }
  }

  // ── 5. Verify stock for each item ─────────────────────────
  // Fetch stock for all relevant product+size combinations
  const productIds = slugs.map((slug) => dbProductMap[slug].id);

  const { data: stockRows, error: stockError } = await supabaseAdmin
    .from("stock")
    .select("product_id, size, quantity")
    .in("product_id", productIds);

  if (stockError) {
    console.error("DB error fetching stock:", stockError.message);
    return Response.json(
      { error: "Failed to verify stock. Please try again." },
      { status: 500 }
    );
  }

  // Build stock lookup: productId_size → quantity
  const stockMap = {};
  (stockRows || []).forEach(({ product_id, size, quantity }) => {
    stockMap[`${product_id}_${size}`] = quantity;
  });

  // Accumulate quantities per product+size in cart (in case same product+size appears twice)
  const cartTotals = {};
  for (const item of items) {
    const productId = dbProductMap[item.id].id;
    const key = `${productId}_${item.size}`;
    cartTotals[key] = (cartTotals[key] || 0) + Number(item.quantity);
  }

  for (const [key, requestedQty] of Object.entries(cartTotals)) {
    const available = stockMap[key] ?? 0;

    if (requestedQty > available) {
      // Find the item to give a user-friendly error message
      const [productId, size] = key.split("_");
      const product = dbProducts.find((p) => p.id === productId);
      const productName = product?.name || "A product";

      if (available === 0) {
        return Response.json(
          { error: `${productName} in size ${size} is out of stock.` },
          { status: 400 }
        );
      }

      return Response.json(
        {
          error: `Only ${available} unit(s) available for ${productName} in size ${size}. Please update your cart.`,
        },
        { status: 400 }
      );
    }
  }

  // ── 6. Calculate totals ───────────────────────────────────
  const subtotal = items.reduce(
    (sum, item) => sum + dbProductMap[item.id].price * Number(item.quantity),
    0
  );
  const total = subtotal + SHIPPING_CHARGE;

  // ── 7. Generate unique order number ───────────────────────
  const orderNumber = "VT-" + Date.now().toString().slice(-8);

  // ── 8. Insert order ───────────────────────────────────────
  const { data: newOrder, error: orderError } = await supabaseAdmin
    .from("orders")
    .insert({
      order_number: orderNumber,
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      address,
      city,
      postal_code: postalCode,
      subtotal,
      shipping: SHIPPING_CHARGE,
      total,
      payment_method: "Cash on Delivery",
      status: "Pending",
    })
    .select("id")
    .single();

  if (orderError || !newOrder) {
    console.error("DB error inserting order:", orderError?.message);
    return Response.json(
      { error: "Failed to place order. Please try again." },
      { status: 500 }
    );
  }

  const orderId = newOrder.id;

  // ── 9. Insert order items ─────────────────────────────────
  const orderItems = items.map((item) => ({
    order_id: orderId,
    product_id: dbProductMap[item.id].id,
    product_name: dbProductMap[item.id].name, // snapshot
    size: item.size,
    quantity: Number(item.quantity),
    unit_price: dbProductMap[item.id].price,  // snapshot
  }));

  const { error: itemsError } = await supabaseAdmin
    .from("order_items")
    .insert(orderItems);

  if (itemsError) {
    console.error("DB error inserting order items:", itemsError.message);
    // Order was saved but items failed — still return success, admin can fix manually
    // In production this would trigger an alert to admin
  }

  // ── 10. Decrement stock ───────────────────────────────────
  // For each unique product+size, reduce stock by the ordered quantity
  for (const [key, orderedQty] of Object.entries(cartTotals)) {
    const [productId, size] = key.split("_");
    const currentQty = stockMap[key] ?? 0;
    const newQty = currentQty - orderedQty;

    const { error: stockUpdateError } = await supabaseAdmin
      .from("stock")
      .update({ quantity: newQty })
      .eq("product_id", productId)
      .eq("size", size);

    if (stockUpdateError) {
      console.error(
        `Stock update failed for product ${productId} size ${size}:`,
        stockUpdateError.message
      );
      // Non-fatal — log and continue. Admin can reconcile manually.
    }
  }

  // ── 11. Send order confirmation email ────────────────────
  // Non-blocking — if email fails, order is still successful
  const orderForEmail = {
    orderNumber,
    customer: { name, email, phone, address, city, postalCode },
    items: items.map((item) => ({
      id: item.id,
      name: dbProductMap[item.id].name,
      price: dbProductMap[item.id].price,
      size: item.size,
      quantity: Number(item.quantity),
    })),
    subtotal,
    shipping: SHIPPING_CHARGE,
    total,
    date: new Date().toISOString(),
  };

  // Fire and forget — don't await so it doesn't slow down the response
  sendOrderConfirmation(orderForEmail).catch((err) =>
    console.error("Email send failed:", err)
  );

  // ── 12. Return success ────────────────────────────────────
  return Response.json({
    success: true,
    order: {
      orderNumber,
      customer: { name, email, phone, address, city, postalCode },
      items: items.map((item) => ({
        id: item.id,
        name: dbProductMap[item.id].name,
        price: dbProductMap[item.id].price,
        image: item.image,
        size: item.size,
        quantity: Number(item.quantity),
      })),
      subtotal,
      shipping: SHIPPING_CHARGE,
      total,
      paymentMethod: "Cash on Delivery",
      date: new Date().toISOString(),
    },
  });
}
