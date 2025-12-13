import { InferCreationAttributes } from 'sequelize'; // <--- 1. Agrega esta importación
import ProductoModel from '../model/producto.model.js';
import { Producto } from '../types/producto.types.js'; // (Ojo con el nombre del archivo si es 'protucto' o 'producto')

export class ProductoRepository {
    
    // 2. Cambia el tipo de 'data' en esta línea:
    async create(data: InferCreationAttributes<ProductoModel>) {
        return await ProductoModel.create(data);
    }

    // El resto de métodos pueden quedar igual o ajustarse si dan problemas similares
    async findAll(categoria?: string) {
        const opciones = categoria ? { where: { categoria } } : {};
        return await ProductoModel.findAll(opciones);
    }

    async findById(id: number) {
        return await ProductoModel.findByPk(id);
    }

    async update(id: number, data: Partial<Producto>) {
        const producto = await this.findById(id);
        if (!producto) return null;
        return await producto.update(data);
    }

    async delete(id: number) {
        const producto = await this.findById(id);
        if (!producto) return false;
        await producto.destroy();
        return true;
    }
}