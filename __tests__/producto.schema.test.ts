// ARCHIVO: __tests__/producto.schema.test.ts
import { productoCreateSchema } from '../src/schemas/producto.schemas.js';

describe('Validación Zod - Producto Schema', () => {

    // TEST 1: Datos válidos
    test('1. Debería validar exitosamente con datos correctos', () => {
        const validData = {
            nombre: "Manzana Verde",
            descripcion: "Manzanas frescas importadas de Ecuador", // > 10 caracteres
            categoria: "frutas", 
            precio: 1.50,
            stock: 100
        };

        const result = productoCreateSchema.safeParse(validData);
        
        if (!result.success) {
            console.error("ERROR TEST 1:", JSON.stringify(result.error.format(), null, 2));
        }
        expect(result.success).toBe(true);
    });

    // TEST 2: Transformaciones (Trim)
    test('2. Debería validar transformaciones (trim en strings)', () => {
        const dataConEspacios = {
            nombre: "  Banana  ",
            descripcion: "   Bananas de Ecuador calidad premium   ",
            categoria: "frutas",
            precio: 0.50,
            stock: 50
        };

        const result = productoCreateSchema.safeParse(dataConEspacios);
        
        if (!result.success) {
             console.error("ERROR TEST 2:", JSON.stringify(result.error.format(), null, 2));
        }
        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.nombre).toBe("Banana");
        }
    });

    // TEST 3: Fallo por nombre corto
    test('3. Debería rechazar datos inválidos (nombre muy corto)', () => {
        const invalidData = {
            nombre: "A", // < 3 caracteres
            descripcion: "Descripción válida",
            categoria: "frutas",
            precio: 10,
            stock: 10
        };
        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });

    // TEST 4: Fallo por precio negativo
    test('4. Debería rechazar precio negativo', () => {
        const invalidData = {
            nombre: "Producto Test",
            descripcion: "Descripción válida larga",
            categoria: "otros",
            precio: -50, // Negativo
            stock: 10
        };
        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });

    // TEST 5: Fallo por categoría inválida
    test('5. Debería rechazar categoría no permitida', () => {
        const invalidData = {
            nombre: "Producto Test",
            descripcion: "Descripción válida larga",
            categoria: "electronica", // Categoría no existe en el enum
            precio: 100,
            stock: 10
        };
        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });

    // TEST 6: Fallo por falta de campo requerido
    test('6. Debería rechazar si falta un campo requerido (stock)', () => {
        const invalidData = {
            nombre: "Producto Test",
            descripcion: "Descripción válida larga",
            categoria: "frutas",
            precio: 100
            // Falta stock
        };
        const result = productoCreateSchema.safeParse(invalidData);
        expect(result.success).toBe(false);
    });
});