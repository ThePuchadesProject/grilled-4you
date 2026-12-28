<div align="center">

# Grilled 4you

Self-service restaurant kiosk and kitchen management web application.

[English](#english) | [Español](#español)

</div>

---

## English

### What the project does

**Grilled 4you** is a Full Stack web application for a grill house restaurant. It works both as a self-service digital kiosk for customers and as a management panel for the kitchen and restaurant staff.

Customers can browse the menu by categories (burgers, hot dogs, sides, drinks, coffees, desserts, and grill plates), build their order, send it to the kitchen, and check a public screen to see when their food is ready to pick up. On the administration side, staff can view pending orders in the kitchen, mark them as completed, and manage the full product catalog.

### Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript 5**
- **Tailwind CSS 3**
- **Zustand 5**
- **SWR 2**
- **Zod 4**
- **React-Toastify**
- **Cloudinary** (`next-cloudinary`)
- **Heroicons** & **React Icons**
- **PostgreSQL**
- **Prisma 6**
- **ESLint**

### Roadmap

- [x] Initial Next.js App Router setup, typography, and base order layout (`/order`)
- [x] Database connection, initial menu data, and category navigation
- [x] Interactive order summary (cart), validation, and order creation
- [x] Admin panel for pending kitchen orders and product catalog with pagination and search
- [x] Forms to create, edit, and delete products with image upload
- [ ] Automatic live updates for kitchen orders and the public ready-to-pick-up screen

### Local Installation

1. Clone the repository and enter the project folder:

   ```bash
   git clone <repository-url>
   cd grilled-4you
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and add your PostgreSQL `DATABASE_URL` and Cloudinary variables (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`, and private server-only `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` to delete replaced images):

   ```bash
   cp .env.example .env
   ```

4. Run the database migrations, generate the Prisma client, and seed the initial menu data:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. Run the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000/order` in your browser.

### Author

Developed as part of **The Puchades Project** — [https://thepuchadesproject.com](https://thepuchadesproject.com)

---

## Español

### Qué hace el proyecto

**Grilled 4you** es una aplicación web Full Stack pensada para un restaurante especializado en comida a la parrilla. Funciona tanto como kiosco digital de autopedido para los clientes como panel de gestión para cocina y administración.

Los clientes pueden recorrer la carta por categorías (hamburguesas, perritos calientes, acompañamientos, bebidas, cafés, postres y platos a la brasa), armar su pedido, enviarlo a cocina y consultar una pantalla pública de pedidos listos para recoger. Desde el panel de administración, el personal puede gestionar las órdenes pendientes en cocina, marcarlas como completadas y administrar el catálogo completo de productos.

### Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript 5**
- **Tailwind CSS 3**
- **Zustand 5**
- **SWR 2**
- **Zod 4**
- **React-Toastify**
- **Cloudinary** (`next-cloudinary`)
- **Heroicons** & **React Icons**
- **PostgreSQL**
- **Prisma 6**
- **ESLint**

### Roadmap

- [x] Configuración inicial en Next.js App Router, tipografía y layout base de pedidos (`/order`)
- [x] Conexión a base de datos, carga inicial de la carta y navegación por categorías
- [x] Resumen interactivo del pedido (carrito), validación y envío de órdenes
- [x] Panel de administración de órdenes en cocina y catálogo con paginación y buscador
- [x] Formularios de creación, edición y borrado de productos con subida de imágenes
- [ ] Actualización automática en tiempo real para cocina y pantalla pública de pedidos listos

### Instalación local

1. Clona el repositorio y entra en la carpeta del proyecto:

   ```bash
   git clone <repository-url>
   cd grilled-4you
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Copia `.env.example` a `.env` y añade tu `DATABASE_URL` de PostgreSQL y tus variables de Cloudinary (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`, y las claves privadas de servidor `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` para borrar imágenes reemplazadas):

   ```bash
   cp .env.example .env
   ```

4. Ejecuta las migraciones de la base de datos, genera el cliente de Prisma y carga los datos iniciales de la carta:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

6. Abre `http://localhost:3000/order` en tu navegador.

### Autor

Desarrollado como parte de **The Puchades Project** — [https://thepuchadesproject.com](https://thepuchadesproject.com)
