import { productoCreateSchema } from '../src/schemas/producto.schemas.js';

describe('Validación Zod - Producto Schema', () => {

    test('Debería validar exitosamente con datos correctos', () => {
        const validData = {
            nombre: "Manzana Verde",
            descripcion: "Manzanas frescas importadas de Ecuador", // > 10 caracteres
            categoria: "frutas", // Debe coincidir exactamente con el array de tipos
            precio: 1.50,
            stock: 100
        };

        const result = productoCreateSchema.safeParse(validData);
        
        // Si falla, mostramos el error detallado en la consola
        if (!result.success) {
            console.error("Error en validación:", JSON.stringify(result.error.format(), null, 2));
        }
        
        expect(result.success).toBe(true);
    });

    test('Debería validar transformaciones (trim en strings)', () => {
        const dataConEspacios = {
            nombre: "  Banana  ",
            descripcion: "   Bananas de Ecuador calidad premium   ",
            categoria: "frutas",
            precio: 0.50,
            stock: 50
        };

        const result = productoCreateSchema.safeParse(dataConEspacios);
        
        if (!result.success) {
             console.error("Error en validación trim:", JSON.stringify(result.error.format(), null, 2));
        }

        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.nombre).toBe("Banana");
            expect(result.data.descripcion.includes("Bananas")).toBe(true);
        }
    });

    test('Debería rechazar datos inválidos (nombre muy corto)', () => {
        const invalidData = {
            nombre: "A",
            descripcion: "Descripción válida",
            categoria: "frutas",
            precio: 10,
            stock: 10
        };

        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });

    test('Debería rechazar precio negativo', () => {
        const invalidData = {
            nombre: "Producto Test",
            descripcion: "Descripción válida para test",
            categoria: "otros",
            precio: -50,
            stock: 10
        };

        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });
});