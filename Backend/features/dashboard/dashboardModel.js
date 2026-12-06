


import sql from "../../config/database.js";

// Admin dashboard
export const getAdminDashboard = async () => {
  const [stats] = await sql`
    SELECT
      (SELECT COUNT(*) FROM users)::INTEGER AS total_users,
      (SELECT COUNT(*) FROM users WHERE role = 'farmer')::INTEGER AS total_farmers,
      (SELECT COUNT(*) FROM users WHERE role = 'buyer')::INTEGER AS total_buyers,
      (SELECT COUNT(*) FROM products)::INTEGER AS total_products,
      (SELECT COUNT(*) FROM orders)::INTEGER AS total_orders,
      (
        SELECT COALESCE(SUM(amount), 0)
        FROM payments
        WHERE payment_status = 'paid'
      ) AS total_sales
  `;

  const recentOrders = await sql`
    SELECT
      o.id,
      o.total_amount,
      o.status,
      o.created_at,
      buyer.full_name AS buyer_name,
      farmer.full_name AS farmer_name
    FROM orders o
    JOIN users buyer ON o.buyer_id = buyer.id
    JOIN users farmer ON o.farmer_id = farmer.id
    ORDER BY o.created_at DESC
    LIMIT 5
  `;

  return { stats, recentOrders };
};

// Farmer dashboard
export const getFarmerDashboard = async (farmerId) => {
  const [stats] = await sql`
    SELECT
      (SELECT COUNT(*) FROM products
       WHERE farmer_id = ${farmerId})::INTEGER AS total_products,

      (SELECT COUNT(*) FROM products
       WHERE farmer_id = ${farmerId}
       AND status = 'available')::INTEGER AS available_products,

      (SELECT COUNT(*) FROM orders
       WHERE farmer_id = ${farmerId}
       AND status = 'pending')::INTEGER AS pending_orders,

      (SELECT COUNT(*) FROM orders
       WHERE farmer_id = ${farmerId}
       AND status = 'completed')::INTEGER AS completed_orders,

      (
        SELECT COALESCE(SUM(p.amount), 0)
        FROM payments p
        JOIN orders o ON p.order_id = o.id
        WHERE o.farmer_id = ${farmerId}
        AND p.payment_status = 'paid'
      ) AS total_sales
  `;

  const recentOrders = await sql`
    SELECT
      o.id,
      o.total_amount,
      o.status,
      o.created_at,
      buyer.full_name AS buyer_name
    FROM orders o
    JOIN users buyer ON o.buyer_id = buyer.id
    WHERE o.farmer_id = ${farmerId}
    ORDER BY o.created_at DESC
    LIMIT 5
  `;

  return { stats, recentOrders };
};

// Buyer dashboard
export const getBuyerDashboard = async (buyerId) => {
  const [stats] = await sql`
    SELECT
      (SELECT COUNT(*) FROM orders
       WHERE buyer_id = ${buyerId})::INTEGER AS total_orders,

      (SELECT COUNT(*) FROM orders
       WHERE buyer_id = ${buyerId}
       AND status = 'pending')::INTEGER AS pending_orders,

      (SELECT COUNT(*) FROM orders
       WHERE buyer_id = ${buyerId}
       AND status = 'completed')::INTEGER AS completed_orders,

      (
        SELECT COALESCE(SUM(p.amount), 0)
        FROM payments p
        JOIN orders o ON p.order_id = o.id
        WHERE o.buyer_id = ${buyerId}
        AND p.payment_status = 'paid'
      ) AS total_paid,

      (SELECT COUNT(*) FROM favorites
       WHERE buyer_id = ${buyerId})::INTEGER AS total_favorites
  `;

  const recentOrders = await sql`
    SELECT
      o.id,
      o.total_amount,
      o.status,
      o.created_at,
      farmer.full_name AS farmer_name
    FROM orders o
    JOIN users farmer ON o.farmer_id = farmer.id
    WHERE o.buyer_id = ${buyerId}
    ORDER BY o.created_at DESC
    LIMIT 5
  `;

  return { stats, recentOrders };
};
