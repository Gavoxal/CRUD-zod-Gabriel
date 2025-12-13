// ARCHIVO: src/schemas/producto.schemas.ts
import { z } from 'zod';
// Asegúrate de que la ruta apunte al archivo correcto con extensión .js para compatibilidad
import { CATEGORIAS_PRODUCTOS } from '../types/producto.types.js';

export const productoCreateSchema = z.object({
    nombre: z.string().min(3).max(100).trim(),
    descripcion: z.string().min(10).max(1000).trim(),
    // Usamos el array importado. Si Zod da problemas, verifica que CATEGORIAS_PRODUCTOS no sea undefined
    categoria: z.enum(CATEGORIAS_PRODUCTOS),
    precio: z.number().positive().max(9999.0),
    stock: z.number().int().positive().max(5000),
    activo: z.boolean().optional().default(true), 
});

export const productoUpdateSchema = productoCreateSchema.partial();

//pregunta de examne, un validador de un precio maximo es de 978
//z.max(999.99) debe ser del rango de el numero maximo que nos dieron 