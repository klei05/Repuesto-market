import { z } from 'zod';

export const ProductInput = z.object({
    sellerId: z.number().int().positive(),
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().min(1),
    price: z.number().positive(),
    stock: z.number().int().min(0),
});

export type ProductInput = z.infer<typeof ProductInput>;

export type Product = {
    id: number;
    sellerId: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    createdAt: string;
};