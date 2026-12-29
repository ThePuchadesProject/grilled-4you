<div align="center">
  <img src="./public/favicon-logo.svg" alt="Grilled 4you Logo" width="80" />
  <h1>Grilled 4you</h1>
  <p><a href="#english">English</a> | <a href="#español">Español</a></p>
</div>

<p align="center">
  <img src="./docs/screenshots/grilled4you_1.png" alt="Grilled 4you - Home" width="98%" />
</p>
<p align="center">
  <img src="./docs/screenshots/grilled4you_2.png" alt="Grilled 4you - Order Kiosk" width="49%" />
  <img src="./docs/screenshots/grilled4you_3.png" alt="Grilled 4you - Admin Orders" width="49%" />
</p>
<p align="center">
  <img src="./docs/screenshots/grilled4you_4.png" alt="Grilled 4you - Manage Products" width="49%" />
  <img src="./docs/screenshots/grilled4you_5.png" alt="Grilled 4you - Orders Ready" width="49%" />
</p>

---

<a name="english"></a>

## English

Full Stack self-service restaurant kiosk, public pickup screen, and kitchen management panel, built as a learning project with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

### What the project does

Grilled 4you lets customers browse a grill house menu by category (drinks, burgers, grill plates, hot dogs, sides, and desserts), build and adjust their order from the kiosk, send it directly to the kitchen, and check a public pickup screen that updates automatically when orders are ready. On the administration side, staff can manage pending kitchen orders in real time and handle the full product catalog with pagination, multi-filter search (text, category, price range, and sorting), creation, editing, deletion with a confirmation modal, and server-side image upload and cleanup in Cloudinary.

### Tech Stack

* **Framework & Language:** Next.js 14 (App Router, Server Actions, Route Handlers), React 18, TypeScript 5
* **Database & ORM:** PostgreSQL, Prisma 6
* **Styling & Icons:** Tailwind CSS 3, Heroicons, React Icons
* **State & Data Fetching:** Zustand 5, SWR 2
* **Validation & Feedback:** Zod 4, React-Toastify
* **Image Hosting:** Cloudinary (server-side upload and signed deletion)
* **Linter:** ESLint

### Roadmap

- [x] Initial Next.js App Router setup, typography, custom scrollbars, and responsive layouts
- [x] PostgreSQL connection with Prisma ORM, data models (`Category`, `Product`, `Order`, `OrderProducts`), migrations, and menu seeding
- [x] Dynamic category navigation and product cards with active state highlighting
- [x] Interactive order cart with Zustand and mobile `Menu` / `Order` tabs
- [x] Order creation with Server Actions, Zod validation (client and server), and toast notifications
- [x] Admin panel for pending kitchen orders with instant SWR cache updates when completed
- [x] Product catalog table (with mobile card view), numeric pagination, and multi-filter search (text, category, price range, sort)
- [x] Create, edit, and delete products with confirmation modal and server-side Cloudinary image upload and cleanup
- [x] Public orders ready screen with live SWR polling and order number badges
- [x] Clean landing page with direct access to Kiosk, Orders Ready, and Admin Panel, plus dynamic page titles

### Local Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Puchades/grilled-4you.git
   cd grilled-4you
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your environment variables using the template:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in `DATABASE_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`, and the private server-only keys `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` (used to delete replaced or removed images).

4. Run migrations, generate the Prisma client, and seed the initial menu data:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:3000`.

---

<a name="español"></a>

## Español

Kiosco digital de autopedido, pantalla pública de recogida y panel de gestión de cocina y catálogo Full Stack, desarrollado como proyecto de aprendizaje con Next.js 14, TypeScript, Tailwind CSS y Prisma.

### Qué hace el proyecto

Grilled 4you permite a los clientes recorrer la carta por categorías (bebidas, hamburguesas, platos a la brasa, perritos calientes, acompañamientos y postres), armar y ajustar su pedido desde el kiosco, enviarlo directamente a cocina y consultar una pantalla pública que se actualiza automáticamente cuando los pedidos están listos. Desde el panel de administración, el personal puede gestionar las órdenes pendientes en cocina en tiempo real y administrar el catálogo completo de productos con paginación, búsqueda con múltiples filtros (texto, categoría, rango de precio y ordenación), creación, edición, borrado con modal de confirmación y subida/limpieza de imágenes en servidor con Cloudinary.

### Tech Stack

* **Framework y Lenguaje:** Next.js 14 (App Router, Server Actions, Route Handlers), React 18, TypeScript 5
* **Base de Datos y ORM:** PostgreSQL, Prisma 6
* **Estilos e Iconos:** Tailwind CSS 3, Heroicons, React Icons
* **Estado y Data Fetching:** Zustand 5, SWR 2
* **Validación y Feedback:** Zod 4, React-Toastify
* **Alojamiento de Imágenes:** Cloudinary (subida y borrado firmado desde servidor)
* **Linter:** ESLint

### Roadmap

- [x] Configuración inicial en Next.js App Router, tipografía, scrollbars personalizadas y layouts responsive
- [x] Conexión a PostgreSQL con Prisma ORM, modelos (`Category`, `Product`, `Order`, `OrderProducts`), migraciones y seed de la carta
- [x] Navegación dinámica por categorías y tarjetas de producto con resaltado de categoría activa
- [x] Carrito interactivo con Zustand y pestañas móviles `Menu` / `Order`
- [x] Creación de pedidos con Server Actions, validación con Zod (cliente y servidor) y notificaciones toast
- [x] Panel de administración de órdenes pendientes con actualización instantánea en caché de SWR al completar
- [x] Catálogo de productos en tabla (con vista de tarjetas en móvil), paginación numérica y buscador con filtros (texto, categoría, precio y orden)
- [x] Creación, edición y borrado de productos con modal de confirmación y subida/limpieza de imágenes en Cloudinary desde servidor
- [x] Pantalla pública de pedidos listos con refresco automático mediante SWR y número de pedido
- [x] Portada limpia con acceso directo a Kiosco, Pedidos Listos y Panel Admin, además de títulos dinámicos por ruta

### Instalación local

1. Clona este repositorio:
   ```bash
   git clone https://github.com/Puchades/grilled-4you.git
   cd grilled-4you
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura tus variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env
   ```
   Abre el archivo `.env` y completa `DATABASE_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` y las claves privadas de servidor `CLOUDINARY_API_KEY` y `CLOUDINARY_API_SECRET` (usadas para borrar imágenes reemplazadas o eliminadas).

4. Ejecuta las migraciones, genera el cliente de Prisma y carga los datos iniciales de la carta:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible localmente en `http://localhost:3000`.

---

## Author / Autor

* **The Puchades Project** - [thepuchadesproject.com](https://thepuchadesproject.com)
