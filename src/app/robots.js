export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/t-shirts", "/hoodies", "/about", "/contact", "/product/", "/search", "/returns-and-refunds", "/privacy-policy"],
        disallow: [
          "/admin/",
          "/backstage/",
          "/api/",
          "/checkout",
          "/your-cart",
          "/order-confirmation",
          "/account",
          "/wishlist",
          "/track-order",
        ],
      },
    ],
    sitemap: "https://shopvoidtheory.com/sitemap.xml",
  };
}
