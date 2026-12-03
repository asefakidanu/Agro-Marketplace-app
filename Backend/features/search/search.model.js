
import sql from "../../config/database.js";

// Search and filter products
export const searchProducts = async (filters) => {
  return await sql`
    SELECT
      p.id,
      p.name,
      p.description,
      p.price,
      p.unit,
      p.quantity,
      p.image_url,
      p.category_id,
      c.name AS category_name,
      u.full_name AS farmer_name

    FROM products p

    JOIN users u ON p.farmer_id = u.id

    LEFT JOIN categories c ON p.category_id = c.id

    WHERE p.status = 'available'
      AND p.quantity > 0

      AND (
        ${filters.name}::TEXT IS NULL
        OR NOT EXISTS (
          SELECT 1
          FROM unnest(
            string_to_array(
              LOWER(TRIM(${filters.name}::TEXT)),
              ' '
            )
          ) AS terms(term)

          WHERE terms.term <> ''
            AND NOT (
              p.name ILIKE '%' || terms.term || '%'
              OR COALESCE(p.description, '') ILIKE '%' || terms.term || '%'
              OR COALESCE(c.name, '') ILIKE '%' || terms.term || '%'
              OR COALESCE(u.full_name, '') ILIKE '%' || terms.term || '%'
            )
        )
      )

      AND (
        ${filters.category_id}::INTEGER IS NULL
        OR p.category_id = ${filters.category_id}::INTEGER
      )

      AND (
        ${filters.min_price}::NUMERIC IS NULL
        OR p.price >= ${filters.min_price}::NUMERIC
      )

      AND (
        ${filters.max_price}::NUMERIC IS NULL
        OR p.price <= ${filters.max_price}::NUMERIC
      )

    ORDER BY p.created_at DESC
  `;
};
