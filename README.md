# FakeStore Catalog

Aplicación web desarrollada con React y Vite que consume datos desde Fake Store API para mostrar un catálogo de productos. Permite buscar productos en tiempo real, visualizar información detallada y navegar entre diferentes vistas mediante React Router.

---

## Tecnologías utilizadas

- React
- Vite
- React Router DOM
- JavaScript (ES6+)
- Tailwind CSS
- Fetch API

---

## Funcionalidades

- Página de bienvenida.
- Consumo de datos desde una API REST.
- Listado dinámico de productos.
- Búsqueda de productos por nombre.
- Vista de detalle de producto.
- Navegación SPA mediante React Router.
- Diseño responsive con Tailwind CSS.

## API utilizada para este proyecto

Fake Store API:

https://fakestoreapi.com/

Endpoint principal:

```http
GET https://fakestoreapi.com/products
```

## 📂 Estructura del proyecto

```text
src
├── assets/
├── components/
│   └── ProductoCard.jsx
├── layout/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Productos.jsx
│   └── ProductoDetail.jsx
├── router/
│   └── index.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Interfaces principales

### - Home

  Pantalla de bienvenida con acceso al catálogo de productos.

### - Productos

Obtiene los productos desde Fake Store API y permite filtrarlos mediante una barra de búsqueda.

### - Detalle de Producto

Muestra la información completa del producto seleccionado.



```text
http://localhost:5173
```
