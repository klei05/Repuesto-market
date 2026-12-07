import pg from 'pg';

const url = process.env.DATABASE_URL;

if (!url) {
  console.error('Falta DATABASE_URL.');
  process.exit(1);
}

const TOTAL = 10_000;
const client = new pg.Client({ connectionString: url });

await client.connect();

try {
  await client.query('BEGIN');

  await client.query(`
    TRUNCATE product_images, product_categories, products,
    categories, sellers RESTART IDENTITY CASCADE
  `);

  await client.query(`
    INSERT INTO sellers (name, email)
    SELECT 'Vendedor ' || n,
           'vendedor' || n || '@repuestomarket.com'
    FROM generate_series(1, 100) AS n
  `);

  await client.query(`
    INSERT INTO categories (name, description)
    SELECT 'Categoría ' || n, 'Categoría de repuestos ' || n
    FROM generate_series(1, 10) AS n
  `);

  await client.query(
    `INSERT INTO products
      (seller_id, name, description, price, stock)
     SELECT ((n - 1) % 100) + 1,
            'Repuesto ' || n,
            'Repuesto de prueba para vehículos',
            (10 + (n % 500))::numeric(12,2),
            n % 100
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL],
  );

  await client.query(`
    INSERT INTO product_categories (product_id, category_id)
    SELECT id, ((id - 1) % 10) + 1 FROM products
    UNION
    SELECT id, (id % 10) + 1 FROM products
  `);

  await client.query('COMMIT');

  console.log(`Listo: ${TOTAL} repuestos insertados.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Error:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}