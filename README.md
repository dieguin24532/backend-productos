# Backend - Productos Financieros

Backend simple con Express que sirve datos mockeados de productos financieros.

## Requisitos

- Node.js 14+
- npm

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

El servidor se iniciará en `http://localhost:3002`

## Endpoints

### GET `/bp/products`

Obtiene todos los productos financieros.

**Respuesta:**

```json
{
  "data": [
    {
      "id": "uno",
      "name": "Tarjeta de Crédito",
      "description": "...",
      "logo": "assets-1.png",
      "date_release": "2025-01-01",
      "date_revision": "2025-01-01"
    }
  ],
  "status": "success",
  "code": 200
}
```

### GET `/bp/products/:id`

Obtiene un producto específico por ID.

### POST `/bp/products`

Crea un nuevo producto (ejemplo adicional).

**Body:**

```json
{
  "name": "Nombre del producto",
  "description": "Descripción",
  "logo": "assets-x.png",
  "date_release": "2025-01-01",
  "date_revision": "2025-01-01"
}
```

## Características

- ✅ CORS habilitado
- ✅ Datos mockeados en memoria
- ✅ Sin dependencia de base de datos
- ✅ Manejo de errores
- ✅ Respuestas JSON estándar

## Notas

Los datos se reinician cada vez que se reinicia el servidor. Para desarrollo es suficiente.
