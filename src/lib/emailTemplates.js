/**
 * VOID THEORY — Email Templates
 * Clean, minimal, brand-consistent.
 * No emojis. No filler copy. No AI patterns.
 */

export function orderConfirmationEmail(order) {
  const { orderNumber, customer, items, subtotal, shipping, total, date } = order;

  const formattedDate = new Date(date).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const itemsHTML = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 14px 0; border-bottom: 1px solid #EDE2D6;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-family: Arial, sans-serif; font-size: 14px; color: #241816;">
                ${item.name}
              </td>
              <td align="right" style="font-family: Arial, sans-serif; font-size: 14px; color: #241816; white-space: nowrap;">
                Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}
              </td>
            </tr>
            <tr>
              <td style="font-family: Arial, sans-serif; font-size: 12px; color: #79564D; padding-top: 3px;">
                Size ${item.size} &nbsp; Qty ${item.quantity}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
    )
    .join("");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Received</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5EFE7; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5EFE7; padding: 48px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width: 560px; width: 100%;">

          <!-- Top bar -->
          <tr>
            <td style="background-color: #4A100E; padding: 36px 48px 32px; text-align: center;">
              <p style="margin: 0 0 20px 0; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 5px; color: #D9B99A;">
                VOID THEORY
              </p>
              <p style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 26px; font-weight: normal; color: #F5EFE7; letter-spacing: 0.5px;">
                Order received.
              </p>
              <p style="margin: 14px 0 0 0; font-family: Arial, sans-serif; font-size: 12px; color: #C4A882;">
                ${formattedDate}
              </p>
            </td>
          </tr>

          <!-- Main -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 40px 48px;">

              <p style="margin: 0 0 6px 0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 1px; color: #98766A;">
                ${customer.name.toUpperCase()}
              </p>
              <p style="margin: 0 0 32px 0; font-family: Arial, sans-serif; font-size: 15px; color: #241816; line-height: 1.65;">
                We have received your order. It will be confirmed and dispatched shortly. Payment is collected on delivery.
              </p>

              <!-- Order number -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 36px;">
                <tr>
                  <td style="border: 1px solid #D9B99A; padding: 20px 24px;">
                    <p style="margin: 0 0 6px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A;">
                      ORDER NUMBER
                    </p>
                    <p style="margin: 0; font-family: 'Courier New', Courier, monospace; font-size: 20px; font-weight: bold; color: #4A100E; letter-spacing: 2px;">
                      ${orderNumber}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Items heading -->
              <p style="margin: 0 0 4px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; border-bottom: 1px solid #EDE2D6; padding-bottom: 12px;">
                ITEMS ORDERED
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsHTML}
              </table>

              <!-- Totals -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 20px;">
                <tr>
                  <td style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 5px 0;">Subtotal</td>
                  <td align="right" style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D;">
                    Rs. ${subtotal.toLocaleString("en-PK")}
                  </td>
                </tr>
                <tr>
                  <td style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 5px 0;">Shipping</td>
                  <td align="right" style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D;">
                    Rs. ${shipping.toLocaleString("en-PK")}
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="border-top: 1px solid #D9B99A; padding-top: 1px;"></td>
                </tr>
                <tr>
                  <td style="font-family: Arial, sans-serif; font-size: 15px; font-weight: bold; color: #241816; padding-top: 12px;">
                    Total
                  </td>
                  <td align="right" style="font-family: Arial, sans-serif; font-size: 15px; font-weight: bold; color: #4A100E; padding-top: 12px;">
                    Rs. ${total.toLocaleString("en-PK")}
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Delivery -->
          <tr>
            <td style="background-color: #F9F4EE; padding: 32px 48px; border-top: 1px solid #EDE2D6;">
              <p style="margin: 0 0 20px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A;">
                DELIVERY DETAILS
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="50%" style="vertical-align: top; padding-right: 16px;">
                    <p style="margin: 0 0 3px 0; font-size: 10px; letter-spacing: 1px; color: #98766A;">NAME</p>
                    <p style="margin: 0 0 18px 0; font-size: 14px; color: #241816;">${customer.name}</p>

                    <p style="margin: 0 0 3px 0; font-size: 10px; letter-spacing: 1px; color: #98766A;">PHONE</p>
                    <p style="margin: 0; font-size: 14px; color: #241816;">${customer.phone}</p>
                  </td>
                  <td width="50%" style="vertical-align: top;">
                    <p style="margin: 0 0 3px 0; font-size: 10px; letter-spacing: 1px; color: #98766A;">ADDRESS</p>
                    <p style="margin: 0; font-size: 14px; color: #241816; line-height: 1.6;">
                      ${customer.address}<br/>
                      ${customer.city}, Pakistan${customer.postalCode ? ` ${customer.postalCode}` : ""}
                    </p>
                  </td>
                </tr>
              </table>

              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 24px;">
                <tr>
                  <td style="border-top: 1px solid #D9B99A; padding-top: 20px; font-family: Arial, sans-serif; font-size: 13px; color: #4A100E;">
                    Cash on Delivery. Payment is collected when your order arrives.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 28px 48px; border-top: 1px solid #EDE2D6; text-align: center;">
              <p style="margin: 0 0 18px 0; font-family: Arial, sans-serif; font-size: 13px; color: #79564D;">
                For any questions about your order, reach us on WhatsApp or email.
              </p>
              <table cellpadding="0" cellspacing="0" align="center">
                <tr>
                  <td style="padding: 0 6px;">
                    <a href="https://wa.me/923322604333"
                       style="display: inline-block; background-color: #4A100E; color: #F5EFE7; text-decoration: none; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 2px; padding: 11px 22px;">
                      WHATSAPP
                    </a>
                  </td>
                  <td style="padding: 0 6px;">
                    <a href="mailto:support@shopvoidtheory.com"
                       style="display: inline-block; border: 1px solid #4A100E; color: #4A100E; text-decoration: none; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 2px; padding: 11px 22px;">
                      EMAIL
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #4A100E; padding: 28px 48px; text-align: center;">
              <p style="margin: 0 0 8px 0; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; letter-spacing: 5px; color: #F5EFE7;">
                VOID THEORY
              </p>
              <p style="margin: 0 0 14px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 2px; color: #C4A882;">
                MADE IN PAKISTAN
              </p>
              <p style="margin: 0; font-family: Arial, sans-serif; font-size: 11px; color: #7A5A4A;">
                shopvoidtheory.com
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`.trim();
}

export function orderStatusEmail(order, newStatus) {
  const messages = {
    Confirmed:  "Your order has been confirmed and is being prepared.",
    Processing: "Your order is being packed and prepared for dispatch.",
    Shipped:    "Your order is on its way. Expect delivery within the next few days.",
    Delivered:  "Your order has been delivered. We hope you love it.",
    Cancelled:  "Your order has been cancelled. If this is a mistake, please contact us.",
  };

  const body = messages[newStatus] || "Your order status has been updated.";

  // Build items list if available
  const items = order.order_items || [];
  const itemsHTML = items.length > 0
    ? `
      <p style="margin: 28px 0 4px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; border-bottom: 1px solid #EDE2D6; padding-bottom: 12px;">
        ORDER SUMMARY
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${items.map((item) => `
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #F5EFE7; font-family: Arial, sans-serif;">
              <p style="margin: 0; font-size: 14px; color: #241816;">${item.product_name}</p>
              <p style="margin: 3px 0 0 0; font-size: 12px; color: #79564D;">Size ${item.size} &nbsp; Qty ${item.quantity}</p>
            </td>
            <td align="right" style="padding: 12px 0; border-bottom: 1px solid #F5EFE7; font-family: Arial, sans-serif; font-size: 14px; color: #241816; white-space: nowrap; vertical-align: top;">
              Rs. ${(item.unit_price * item.quantity).toLocaleString("en-PK")}
            </td>
          </tr>
        `).join("")}
        ${order.total ? `
          <tr>
            <td style="padding-top: 14px; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; color: #241816;">Total</td>
            <td align="right" style="padding-top: 14px; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; color: #4A100E;">
              Rs. ${order.total.toLocaleString("en-PK")}
            </td>
          </tr>
        ` : ""}
      </table>
    `
    : "";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Order Update</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5EFE7; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5EFE7; padding: 48px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width: 560px; width: 100%;">

          <tr>
            <td style="background-color: #4A100E; padding: 36px 48px; text-align: center;">
              <p style="margin: 0 0 20px 0; font-size: 11px; letter-spacing: 5px; color: #D9B99A;">VOID THEORY</p>
              <p style="margin: 0; font-family: Georgia, serif; font-size: 24px; font-weight: normal; color: #F5EFE7;">
                ${newStatus}.
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color: #FFFFFF; padding: 40px 48px;">
              <p style="margin: 0 0 6px 0; font-size: 12px; letter-spacing: 1px; color: #98766A;">
                ${order.customer_name.toUpperCase()}
              </p>
              <p style="margin: 0 0 28px 0; font-size: 15px; color: #241816; line-height: 1.65;">
                ${body}
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border: 1px solid #D9B99A; padding: 20px 24px;">
                    <p style="margin: 0 0 6px 0; font-size: 10px; letter-spacing: 3px; color: #98766A;">ORDER NUMBER</p>
                    <p style="margin: 0; font-family: 'Courier New', monospace; font-size: 20px; font-weight: bold; color: #4A100E; letter-spacing: 2px;">
                      ${order.order_number}
                    </p>
                  </td>
                </tr>
              </table>

              ${itemsHTML}
            </td>
          </tr>

          <tr>
            <td style="background-color: #F9F4EE; padding: 24px 48px; border-top: 1px solid #EDE2D6; text-align: center;">
              <p style="margin: 0 0 16px 0; font-size: 13px; color: #79564D;">
                Questions? We are here to help.
              </p>
              <a href="https://wa.me/923322604333"
                 style="display: inline-block; background-color: #4A100E; color: #F5EFE7; text-decoration: none; font-size: 11px; letter-spacing: 2px; padding: 11px 22px;">
                WHATSAPP
              </a>
            </td>
          </tr>

          <tr>
            <td style="background-color: #4A100E; padding: 28px 48px; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; letter-spacing: 5px; color: #F5EFE7;">VOID THEORY</p>
              <p style="margin: 0; font-size: 11px; color: #7A5A4A;">shopvoidtheory.com</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`.trim();
}
