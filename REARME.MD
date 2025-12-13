# Informe Técnico: API REST de Gestión de Productos (PE-2.1)

**Alumno:** Gabriel Sarango 
**Tecnología:** Node.js + TypeScript + MySQL

---

## 1. Descripción del Proyecto

Este proyecto consiste en el desarrollo de una **API RESTful** para la gestión de inventario. El objetivo principal fue implementar una arquitectura robusta, modular y tipada estáticamente utilizando **TypeScript**. Se implementaron patrones de diseño modernos, validación estricta de datos con **Zod** y un ORM (**Sequelize**) para la interacción con la base de datos MySQL.

## 2. Herramientas y Stack Tecnológico

Para el desarrollo de esta solución se seleccionaron las siguientes herramientas:

* **Entorno de Ejecución:** Node.js (v18+)
* **Lenguaje:** TypeScript (para seguridad de tipos y mantenibilidad)
* **Framework Web:** Express.js (v5.0)
* **Base de Datos:** MySQL
* **ORM:** Sequelize (abstracción de SQL)
* **Validación:** Zod (validación de esquemas y variables de entorno)
* **Logging:** Pino (logging estructurado de alto rendimiento)

---

## 3. 🛠️ Paso a Paso: Creación e Instalación

A continuación, se detallan los comandos técnicos ejecutados para la construcción del entorno de desarrollo y la instalación de las dependencias necesarias.

### Paso 1: Inicialización del Proyecto
Se creó el directorio del proyecto y se inicializó el manifiesto de Node.js.

```bash
mkdir api_productos
cd api_productos
npm init -y
```

### Paso 2: Instalación de Dependencias de Desarrollo (DevDependencies)
Se instaló TypeScript y las definiciones de tipos necesarias para que Node.js y Express funcionen con tipado estático, además de herramientas como tsx para la ejecución directa y nodemon para el reinicio automático.

```bash
npm install -D typescript tsx nodemon @types/node @types/express @types/cors
```

Paso 3: Inicialización de la Configuración TypeScript
Se generó el archivo tsconfig.json para configurar el compilador.

```bash
npx tsc --init
```

### Paso 4: Instalación de Dependencias del Core (Producción)
Se instalaron los paquetes fundamentales para el servidor, seguridad, base de datos y validaciones.

### 4.1. Framework y Servidor Web:
```
npm install express cors dotenv
```
### 4.2. Base de Datos (ORM y Driver):
```
npm install sequelize mysql2
```
### 4.3. Seguridad y Middleware:
```
npm install helmet express-rate-limit
```
### 4.4. Validación y Utilidades:
```
npm install zod pino pino-pretty
```
### 4. Configuración del Entorno (.env)
El sistema requiere la configuración de variables de entorno. Se ha implementado un sistema de validación que impide el arranque si estas no están definidas correctamente.

Crear un archivo .env en la raíz con:

PORT=4000
NODE_ENV=development
CORS=*

# Credenciales de Base de Datos MySQL
DB_HOST=localhost
DB_PORT=3306
DB_NAME=api_productos_db
DB_USER=root
DB_PASS=root



### 5. Arquitectura del Código
El proyecto sigue una arquitectura por capas para asegurar la separación de responsabilidades:

src/config/: Contiene la configuración de la base de datos (database.ts), el logger y la validación de variables de entorno (env.ts).

src/model/: Define el modelo de datos Producto usando Sequelize.

src/schemas/: Esquemas de validación Zod (productoCreateSchema, etc.) que aseguran la integridad de los datos entrantes.

src/controllers/: Lógica de negocio. Recibe la petición, consulta el modelo y responde al cliente.

src/routes/: Definición de los endpoints y verbos HTTP.

### 6. Ejecución del Proyecto
Los siguientes scripts fueron configurados en el package.json para facilitar el flujo de trabajo:

Para desarrollo (con recarga en caliente):
```
npm run dev
```

![IMAGEN de captura 1](capturas_Proceso/paso_8.png)
![IMAGEN de captura 1](capturas_Proceso/paso_8.1.png)

### Fecha 12 de Diciembre 2025


### Aseguramiento de la Calidad (Testing Unitario)
Como parte de la actividad autónoma, se implementaron pruebas unitarias utilizando Jest.

### Configuración
Se configuró Jest para trabajar con TypeScript y módulos ES (ESM), habilitando sourceMap para una correcta lectura de la cobertura.

Comandos:

Ejecutar tests: npm test

Generar reporte de cobertura: npm test -- --coverage

### Suites de Pruebas
Se desarrollaron dos suites de pruebas principales:

Repository Tests (__tests__/producto.repository.test.ts):

Se validaron los métodos CRUD: create, findAll, findById, update, delete.

Se utilizó Mocking para simular el comportamiento de Sequelize sin tocar la base de datos real.

Schema Tests (__tests__/producto.schema.test.ts):

Se validaron las reglas de negocio definidas en Zod.

Casos probados: Tipos de datos correctos, validación de longitud mínima, rechazo de precios negativos, categorías permitidas.

### Reporte de Cobertura de Código
Se logró una cobertura del 100% en las capas críticas analizadas (Repositorios, Esquemas y Tipos).

![IMAGEN de captura 10](capturas_Proceso/captura_10.png)



La implementación de mapas de código en línea (inlineSourceMap) y la configuración correcta de ts-jest permitieron verificar que toda la lógica de acceso a datos y validación está correctamente protegida por pruebas automatizadas.