import type { Pool } from '../shared/db.ts';
import type { Product, ProductInput } from './product.model.ts';

type ProductRow = {
    id: number;
    seller_id: number;
    name: string;
    description: string;
    price: string;
    stock: number;
    created_at: Date;
};

const COLUMNS =
    'id, seller_id, name, description, price, stock, created_at';

function toProduct(row: ProductRow): Product {
    return {
        id: row.id,
        sellerId: row.seller_id,
        name: row.name,
        description: row.description,
        price: Number(row.price),
        stock: row.stock,
        createdAt: row.created_at.toISOString(),
    };
}

export function createProductRepository(pool: Pool) {
    return {
        async list(): Promise<Product[]> {
            const { rows } = await pool.query<ProductRow>(
                `SELECT ${COLUMNS} FROM products ORDER BY id DESC LIMIT 500`,
            );
            return rows.map(toProduct);
        },

        async findById(id: number): Promise<Product | null> {
            const { rows } = await pool.query<ProductRow>(
                `SELECT ${COLUMNS} FROM products WHERE id = $1`,
                [id],
            );
            return rows[0] ? toProduct(rows[0]) : null;
        },

        async create(input: ProductInput): Promise<Product> {
            const { rows } = await pool.query<ProductRow>(
                `INSERT INTO products
         (seller_id, name, description, price, stock)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${COLUMNS}`,
                [input.sellerId, input.name, input.description, input.price, input.stock],
            );
            return toProduct(rows[0]!);
        },

        async update(id: number, input: ProductInput): Promise<Product | null> {
            const { rows } = await pool.query<ProductRow>(
                `UPDATE products
         SET seller_id = $2, name = $3, description = $4,
             price = $5, stock = $6
         WHERE id = $1
         RETURNING ${COLUMNS}`,
                [id, input.sellerId, input.name, input.description, input.price, input.stock],
            );
            return rows[0] ? toProduct(rows[0]) : null;
        },

        async remove(id: number): Promise<boolean> {
            const result = await pool.query(
                'DELETE FROM products WHERE id = $1',
                [id],
            );
            return (result.rowCount ?? 0) > 0;
        },
    };
}

export type ProductRepository = ReturnType<typeof createProductRepository>;