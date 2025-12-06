import {z} from 'zod';
import { CATEGORIAS_PRODUCTOS } from '../types/protucto.types';

//pregunta de examne 
export const productoCreateSchema = z.object({
    nombre: z.string().min(3).max(100).trim(),
    descripcion: z.string().min(10).max(1000).trim(),
    categoria: z.enum(CATEGORIAS_PRODUCTOS),
    precio: z.number().positive().max(9999.0),
    stock: z.number().int().positive().max(5000),
    activo: z.boolean().optional().default(true), 


})

export const productoUpdateSchema = productoCreateSchema.partial()

//pregunta de examne, un validador de un precio maximo es de 978
//z.max(999.99) debe ser del rango de el numero maximo que nos dieron 