import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
    process.loadEnvFile('.env');
} catch {
    // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

let sellerId: number;

beforeEach(async () => {
    await pool.query(`
   TRUNCATE sellers RESTART IDENTITY CASCADE
  `);

    const seller = await pool.query(
        `INSERT INTO sellers (name, email)
     VALUES ('Vendedor de prueba', 'prueba@test.com')
     RETURNING id`,
    );

    sellerId = seller.rows[0].id;
});

afterAll(async () => {
    await pool.end();
});

const product = () => ({
    sellerId,
    name: 'Filtro de aceite',
    description: 'Filtro para vehículo de prueba',
    price: 25,
    stock: 10,
});

describe('API /api/products', () => {
    it('lista los repuestos', async () => {
        const res = await request(app).get('/api/products');
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });

    it('crea un repuesto', async () => {
        const res = await request(app)
            .post('/api/products')
            .send(product());

        expect(res.status).toBe(201);
        expect(res.body).toMatchObject({
            name: 'Filtro de aceite',
            price: 25,
            stock: 10,
        });
    });

    it('muestra un repuesto por su ID', async () => {
        const created = await request(app)
            .post('/api/products')
            .send(product());

        const res = await request(app)
            .get(`/api/products/${created.body.id}`);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Filtro de aceite');
    });

    it('edita un repuesto', async () => {
        const created = await request(app)
            .post('/api/products')
            .send(product());

        const res = await request(app)
            .put(`/api/products/${created.body.id}`)
            .send({ ...product(), name: 'Filtro actualizado' });

        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Filtro actualizado');
    });

    it('elimina un repuesto', async () => {
        const created = await request(app)
            .post('/api/products')
            .send(product());

        const res = await request(app)
            .delete(`/api/products/${created.body.id}`);

        expect(res.status).toBe(204);
    });

    it('responde 404 si el repuesto no existe', async () => {
        const res = await request(app).get('/api/products/999999');
        expect(res.status).toBe(404);
    });
});