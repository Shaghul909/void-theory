import { Resend } from "resend";
import { orderConfirmationEmail, orderStatusEmail } from "./emailTemplates";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "orders@shopvoidtheory.com";

/**
 * Send order confirmation email to the customer.
 * Called after a successful order is saved to the DB.
 *
 * @param {object} order - Full order object from /api/orders
 * @returns {Promise<boolean>} true if sent successfully, false otherwise
 */
export async function sendOrderConfirmation(order) {
  // Only send if customer provided an email
  if (!order.customer?.email) return false;

  try {
    const { error } = await resend.emails.send({
      from: `VOID THEORY <${FROM}>`,
      to: [order.customer.email],
      subject: `Order Confirmed — ${order.orderNumber} | VOID THEORY`,
      html: orderConfirmationEmail(order),
    });

    if (error) {
      console.error("Resend error (order confirmation):", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Failed to send order confirmation email:", err);
    return false;
  }
}

/**
 * Send order status update email to the customer.
 * Called when admin updates order status to Confirmed, Shipped, or Delivered.
 *
 * @param {object} order - Full order row from DB (must have customer_email, customer_name, order_number)
 * @param {string} newStatus - The new status value
 * @returns {Promise<boolean>}
 */
export async function sendOrderStatusUpdate(order, newStatus) {
  // Only send for meaningful status changes, and only if email exists
  const NOTIFY_STATUSES = ["Confirmed", "Shipped", "Delivered", "Cancelled"];
  if (!NOTIFY_STATUSES.includes(newStatus)) return false;
  if (!order.customer_email) return false;

  try {
    const statusSubjects = {
      Confirmed:  `Your order is confirmed — ${order.order_number}`,
      Shipped:    `Your order is on its way — ${order.order_number}`,
      Delivered:  `Your order has been delivered — ${order.order_number}`,
      Cancelled:  `Your order has been cancelled — ${order.order_number}`,
    };

    const { error } = await resend.emails.send({
      from: `VOID THEORY <${FROM}>`,
      to: [order.customer_email],
      subject: statusSubjects[newStatus] || `Order update — ${order.order_number}`,
      html: orderStatusEmail(order, newStatus),
    });

    if (error) {
      console.error("Resend error (status update):", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Failed to send status update email:", err);
    return false;
  }
}
