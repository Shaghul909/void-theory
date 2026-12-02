/**
 * VOID THEORY — Email Templates
 * All emails use inline styles for maximum email client compatibility.
 * Tested structure works in Gmail, Outlook, Apple Mail.
 */

/**
 * Order confirmation email HTML.
 * @param {object} order - The order object from /api/orders response
 * @returns {string} Full HTML string
 */
export function orderConfirmationEmail(order) {
  const {
    orderNumber,
    customer,
    items,
    subtotal,
    shipping,
    total,
    date,
  } = order;

  const formattedDate = new Date(date).toLocaleDateString("en-PK", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const itemsHTML = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 16px 0; border-bottom: 1px solid #EDE2D6;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-family: Georgia, serif; font-size: 15px; color: #241816; font-weight: 600;">
                ${item.name}
              </td>
              <td align="right" style="font-family: Arial, sans-serif; font-size: 14px; color: #241816; white-space: nowrap;">
                Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}
              </td>
            </tr>
            <tr>
              <td style="font-family: Arial, sans-serif; font-size: 12px; color: #79564D; padding-top: 4px; letter-spacing: 0.5px;">
                Size: ${item.size} &nbsp;·&nbsp; Qty: ${item.quantity} &nbsp;·&nbsp; Rs. ${item.price.toLocaleString("en-PK")} each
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
  <title>Order Confirmed — VOID THEORY</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5EFE7; font-family: Arial, sans-serif;">

  <!-- Wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5EFE7; padding: 40px 20px;">
    <tr>
      <td align="center">

        <!-- Email container -->
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">

          <!-- Header -->
          <tr>
            <td style="background-color: #4A100E; padding: 40px 48px; text-align: center;">
              <p style="margin: 0 0 8px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 4px; color: #D9B99A; text-transform: uppercase;">
                VOID THEORY
              </p>
              <h1 style="margin: 0; font-family: Georgia, serif; font-size: 28px; font-weight: normal; color: #F5EFE7; letter-spacing: 1px;">
                Order Confirmed.
              </h1>
              <p style="margin: 12px 0 0 0; font-family: Arial, sans-serif; font-size: 12px; color: #D9B99A; letter-spacing: 0.5px;">
                ${formattedDate}
              </p>
            </td>
          </tr>

          <!-- Urdu poetry strip -->
          <tr>
            <td style="background-color: #3A0C0B; padding: 16px 48px; text-align: center;">
              <p style="margin: 0; font-size: 14px; color: #D9B99A; font-style: italic; letter-spacing: 0.3px;">
                "Beyond the ordinary — your order is on its way."
              </p>
            </td>
          </tr>

          <!-- Main content -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 40px 48px;">

              <!-- Greeting -->
              <p style="margin: 0 0 8px 0; font-family: Arial, sans-serif; font-size: 13px; letter-spacing: 2px; color: #98766A; text-transform: uppercase;">
                Hello, ${customer.name}
              </p>
              <p style="margin: 0 0 32px 0; font-family: Arial, sans-serif; font-size: 15px; color: #241816; line-height: 1.7;">
                Thank you for your order. We've received it and will confirm it shortly. 
                Your order will be delivered Cash on Delivery.
              </p>

              <!-- Order number box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 32px;">
                <tr>
                  <td style="background-color: #F5EFE7; border: 1px solid #D9B99A; padding: 20px 24px; border-radius: 8px;">
                    <p style="margin: 0 0 4px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; text-transform: uppercase;">
                      Order Number
                    </p>
                    <p style="margin: 0; font-family: 'Courier New', monospace; font-size: 22px; font-weight: bold; color: #4A100E; letter-spacing: 2px;">
                      ${orderNumber}
                    </p>
                    <p style="margin: 8px 0 0 0; font-family: Arial, sans-serif; font-size: 11px; color: #79564D;">
                      Keep this number to track your order status.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <p style="margin: 0 0 20px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; text-transform: uppercase; border-bottom: 1px solid #EDE2D6; padding-bottom: 12px;">
                Order Summary
              </p>

              <!-- Items -->
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsHTML}
              </table>

              <!-- Totals -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 24px;">
                <tr>
                  <td style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 6px 0;">Subtotal</td>
                  <td align="right" style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 6px 0;">
                    Rs. ${subtotal.toLocaleString("en-PK")}
                  </td>
                </tr>
                <tr>
                  <td style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 6px 0;">Shipping</td>
                  <td align="right" style="font-family: Arial, sans-serif; font-size: 13px; color: #79564D; padding: 6px 0;">
                    Rs. ${shipping.toLocaleString("en-PK")}
                  </td>
                </tr>
                <tr>
                  <td style="border-top: 2px solid #4A100E; padding-top: 14px; font-family: Arial, sans-serif; font-size: 16px; font-weight: bold; color: #241816;">
                    Total
                  </td>
                  <td align="right" style="border-top: 2px solid #4A100E; padding-top: 14px; font-family: Arial, sans-serif; font-size: 16px; font-weight: bold; color: #4A100E;">
                    Rs. ${total.toLocaleString("en-PK")}
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 32px 0 0 0;">
                <tr>
                  <td style="border-top: 1px solid #EDE2D6;"></td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Delivery details -->
          <tr>
            <td style="background-color: #F9F4EE; padding: 32px 48px; border-top: 1px solid #EDE2D6;">
              <p style="margin: 0 0 20px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; text-transform: uppercase;">
                Delivery Details
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="50%" style="vertical-align: top; padding-right: 16px;">
                    <p style="margin: 0 0 4px 0; font-size: 10px; letter-spacing: 2px; color: #98766A; text-transform: uppercase;">Name</p>
                    <p style="margin: 0 0 16px 0; font-size: 14px; color: #241816;">${customer.name}</p>

                    <p style="margin: 0 0 4px 0; font-size: 10px; letter-spacing: 2px; color: #98766A; text-transform: uppercase;">Phone</p>
                    <p style="margin: 0 0 16px 0; font-size: 14px; color: #241816;">${customer.phone}</p>
                  </td>
                  <td width="50%" style="vertical-align: top;">
                    <p style="margin: 0 0 4px 0; font-size: 10px; letter-spacing: 2px; color: #98766A; text-transform: uppercase;">Address</p>
                    <p style="margin: 0 0 16px 0; font-size: 14px; color: #241816; line-height: 1.6;">
                      ${customer.address}<br/>
                      ${customer.city}, Pakistan
                      ${customer.postalCode ? `<br/>${customer.postalCode}` : ""}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Payment method -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 8px;">
                <tr>
                  <td style="background-color: #EDE2D6; padding: 14px 20px; border-radius: 6px;">
                    <p style="margin: 0; font-size: 12px; color: #4A100E; font-weight: bold; letter-spacing: 0.5px;">
                      💵 Cash on Delivery — Pay when your order arrives.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- What's next -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 32px 48px; border-top: 1px solid #EDE2D6;">
              <p style="margin: 0 0 16px 0; font-family: Arial, sans-serif; font-size: 10px; letter-spacing: 3px; color: #98766A; text-transform: uppercase;">
                What Happens Next
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding: 10px 0; font-size: 13px; color: #241816; line-height: 1.6; border-bottom: 1px solid #F5EFE7;">
                    <span style="color: #4A100E; font-weight: bold; margin-right: 8px;">01</span>
                    We confirm your order and prepare it for dispatch.
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-size: 13px; color: #241816; line-height: 1.6; border-bottom: 1px solid #F5EFE7;">
                    <span style="color: #4A100E; font-weight: bold; margin-right: 8px;">02</span>
                    Your order is packed and handed to the courier.
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-size: 13px; color: #241816; line-height: 1.6;">
                    <span style="color: #4A100E; font-weight: bold; margin-right: 8px;">03</span>
                    Delivery to your door. Pay cash on arrival.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact + support -->
          <tr>
            <td style="background-color: #F5EFE7; padding: 28px 48px; border-top: 1px solid #EDE2D6; text-align: center;">
              <p style="margin: 0 0 12px 0; font-size: 13px; color: #241816; line-height: 1.7;">
                Questions about your order? We're here.
              </p>
              <table cellpadding="0" cellspacing="0" align="center">
                <tr>
                  <td style="padding: 0 8px;">
                    <a href="https://wa.me/923322604333" style="display: inline-block; background-color: #4A100E; color: #F5EFE7; text-decoration: none; font-size: 11px; letter-spacing: 2px; padding: 12px 24px; border-radius: 4px;">
                      WHATSAPP US
                    </a>
                  </td>
                  <td style="padding: 0 8px;">
                    <a href="mailto:support@shopvoidtheory.com" style="display: inline-block; border: 1px solid #4A100E; color: #4A100E; text-decoration: none; font-size: 11px; letter-spacing: 2px; padding: 12px 24px; border-radius: 4px;">
                      EMAIL US
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #4A100E; padding: 32px 48px; text-align: center;">
              <p style="margin: 0 0 6px 0; font-family: Arial, sans-serif; font-size: 18px; font-weight: bold; letter-spacing: 4px; color: #F5EFE7;">
                VOID THEORY
              </p>
              <p style="margin: 0 0 16px 0; font-size: 10px; letter-spacing: 3px; color: #D9B99A; text-transform: uppercase;">
                BEYOND THE ORDINARY · MADE IN PAKISTAN
              </p>
              <p style="margin: 0; font-size: 10px; color: #98766A;">
                © ${new Date().getFullYear()} VOID THEORY. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
        <!-- End email container -->

      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();
}

/**
 * Order status update email HTML.
 * Sent when admin changes order status to Confirmed, Shipped, or Delivered.
 */
export function orderStatusEmail(order, newStatus) {
  const statusMessages = {
    Confirmed: {
      headline: "Your order is confirmed.",
      body: "Great news! We've confirmed your order and it's being prepared for dispatch.",
      emoji: "✅",
    },
    Processing: {
      headline: "Your order is being processed.",
      body: "Your order is currently being packed and prepared for the courier.",
      emoji: "📦",
    },
    Shipped: {
      headline: "Your order is on its way.",
      body: "Your order has been handed to the courier and is on its way to you. Get ready to receive it!",
      emoji: "🚚",
    },
    Delivered: {
      headline: "Your order has been delivered.",
      body: "Your order has been delivered. We hope you love it! If you have any questions, we're always here.",
      emoji: "🎉",
    },
    Cancelled: {
      headline: "Your order has been cancelled.",
      body: "Your order has been cancelled. If you think this is a mistake or have questions, please contact us.",
      emoji: "❌",
    },
  };

  const info = statusMessages[newStatus] || {
    headline: `Order status: ${newStatus}`,
    body: "Your order status has been updated.",
    emoji: "📋",
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Order Update — VOID THEORY</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5EFE7; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5EFE7; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">

          <!-- Header -->
          <tr>
            <td style="background-color: #4A100E; padding: 40px 48px; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 10px; letter-spacing: 4px; color: #D9B99A; text-transform: uppercase;">VOID THEORY</p>
              <p style="margin: 0 0 12px 0; font-size: 32px;">${info.emoji}</p>
              <h1 style="margin: 0; font-family: Georgia, serif; font-size: 26px; font-weight: normal; color: #F5EFE7;">
                ${info.headline}
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 40px 48px;">
              <p style="margin: 0 0 8px 0; font-size: 13px; letter-spacing: 2px; color: #98766A; text-transform: uppercase;">
                Hello, ${order.customer_name}
              </p>
              <p style="margin: 0 0 28px 0; font-size: 15px; color: #241816; line-height: 1.7;">
                ${info.body}
              </p>

              <!-- Order number -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color: #F5EFE7; border: 1px solid #D9B99A; padding: 20px 24px; border-radius: 8px;">
                    <p style="margin: 0 0 4px 0; font-size: 10px; letter-spacing: 3px; color: #98766A; text-transform: uppercase;">Order Number</p>
                    <p style="margin: 0; font-family: 'Courier New', monospace; font-size: 22px; font-weight: bold; color: #4A100E; letter-spacing: 2px;">
                      ${order.order_number}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact -->
          <tr>
            <td style="background-color: #F5EFE7; padding: 28px 48px; text-align: center; border-top: 1px solid #EDE2D6;">
              <p style="margin: 0 0 12px 0; font-size: 13px; color: #241816;">Need help? Contact us anytime.</p>
              <a href="https://wa.me/923322604333" style="display: inline-block; background-color: #4A100E; color: #F5EFE7; text-decoration: none; font-size: 11px; letter-spacing: 2px; padding: 12px 24px; border-radius: 4px;">
                WHATSAPP US
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #4A100E; padding: 28px 48px; text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 16px; font-weight: bold; letter-spacing: 4px; color: #F5EFE7;">VOID THEORY</p>
              <p style="margin: 0; font-size: 10px; color: #98766A;">© ${new Date().getFullYear()} VOID THEORY. Made in Pakistan.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();
}
