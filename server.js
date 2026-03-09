const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Datos mockeados de productos financieros
const productosFinancieros = [
  {
    id: 'uno',
    name: 'Tarjeta de Crédito',
    description: 'Tarjeta de crédito internacional con límite flexible y promociones especiales',
    logo: 'assets-1.png',
    date_release: '2025-01-01',
    date_revision: '2025-01-01'
  },
  {
    id: 'dos',
    name: 'Cuenta Corriente',
    description: 'Cuenta corriente con transferencias gratuitas y acceso a cajas automáticas',
    logo: 'assets-2.png',
    date_release: '2025-01-02',
    date_revision: '2025-01-02'
  },
  {
    id: 'tres',
    name: 'Préstamo Personal',
    description: 'Préstamo personal con tasas competitivas y plazos flexibles de hasta 60 meses',
    logo: 'assets-3.png',
    date_release: '2025-01-03',
    date_revision: '2025-01-03'
  },
  {
    id: 'cuatro',
    name: 'Cuenta de Ahorros',
    description: 'Cuenta de ahorros con intereses competitivos y acceso digital 24/7',
    logo: 'assets-4.png',
    date_release: '2025-01-04',
    date_revision: '2025-01-04'
  },
  {
    id: 'cinco',
    name: 'Fondo de Inversión',
    description: 'Fondo de inversión diversificado con rendimientos variables según mercado',
    logo: 'assets-5.png',
    date_release: '2025-01-05',
    date_revision: '2025-01-05'
  },
  {
    id: 'seis',
    name: 'Tarjeta de Débito',
    description: 'Tarjeta de débito con cashback y compras protegidas a nivel mundial',
    logo: 'assets-6.png',
    date_release: '2025-01-06',
    date_revision: '2025-01-06'
  },
  {
    id: 'siete',
    name: 'Línea de Crédito',
    description: 'Línea de crédito rotativa con tasas preferenciales para clientes selectos',
    logo: 'assets-7.png',
    date_release: '2025-01-07',
    date_revision: '2025-01-07'
  },
  {
    id: 'ocho',
    name: 'Depósito a Plazo',
    description: 'Depósito a plazo fijo con rentabilidad garantizada y sin comisiones',
    logo: 'assets-8.png',
    date_release: '2025-01-08',
    date_revision: '2025-01-08'
  }
];

// ============== RUTAS GET ==============

/**
 * GET / - Ruta raíz de salud
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Backend de Productos Financieros',
    version: '1.0.0',
    status: 'running'
  });
});

/**
 * GET /bp/products - Obtener todos los productos
 */
app.get('/bp/products', (req, res) => {
  res.json({
    data: productosFinancieros,
    status: 'success',
    code: 200
  });
});

/**
 * GET /bp/products/verification/:id - Verificar si un producto existe
 * IMPORTANTE: Esta ruta DEBE estar ANTES que GET /bp/products/:id
 */
app.get('/bp/products/verification/:id', (req, res) => {
  const { id } = req.params;
  const existe = productosFinancieros.some(p => p.id === id);
  res.json(existe);
});

/**
 * GET /bp/products/:id - Obtener un producto específico
 */
app.get('/bp/products/:id', (req, res) => {
  const { id } = req.params;
  const producto = productosFinancieros.find(p => p.id === id);

  if (!producto) {
    return res.status(404).json({
      name: 'NotFoundError',
      message: 'Not product found with that identifier'
    });
  }

  res.json({
    data: producto,
    status: 'success',
    code: 200
  });
});

// ============== RUTAS POST ==============

/**
 * POST /bp/products - Crear un nuevo producto
 */
app.post('/bp/products', (req, res) => {
  const { id, name, description, logo, date_release, date_revision } = req.body;

  // Validar campos requeridos
  if (!id || !name || !description || !logo || !date_release || !date_revision) {
    return res.status(400).json({
      name: 'BadRequestError',
      message: 'Invalid body. Check \'errors\' property for more info.'
    });
  }

  // Validar que el ID no exista
  if (productosFinancieros.find(p => p.id === id)) {
    return res.status(400).json({
      name: 'BadRequestError',
      message: 'El ID del producto ya existe'
    });
  }

  const nuevoProducto = {
    id,
    name,
    description,
    logo,
    date_release,
    date_revision
  };

  productosFinancieros.push(nuevoProducto);

  res.status(200).json({
    message: 'Product added successfully',
    data: nuevoProducto
  });
});

// ============== RUTAS PUT ==============

/**
 * PUT /bp/products/:id - Actualizar un producto existente
 */
app.put('/bp/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, logo, date_release, date_revision } = req.body;

  const indice = productosFinancieros.findIndex(p => p.id === id);

  if (indice === -1) {
    return res.status(404).json({
      name: 'NotFoundError',
      message: 'Not product found with that identifier'
    });
  }

  if (!name || !description || !logo || !date_release || !date_revision) {
    return res.status(400).json({
      name: 'BadRequestError',
      message: 'Invalid body. Check \'errors\' property for more info.'
    });
  }

  const productoActualizado = {
    id,
    name,
    description,
    logo,
    date_release,
    date_revision
  };

  productosFinancieros[indice] = productoActualizado;

  res.json({
    message: 'Product updated successfully',
    data: productoActualizado
  });
});

// ============== RUTAS DELETE ==============

/**
 * DELETE /bp/products/:id - Eliminar un producto
 */
app.delete('/bp/products/:id', (req, res) => {
  const { id } = req.params;

  const indice = productosFinancieros.findIndex(p => p.id === id);

  if (indice === -1) {
    return res.status(404).json({
      name: 'NotFoundError',
      message: 'Not product found with that identifier'
    });
  }

  productosFinancieros.splice(indice, 1);

  res.json({
    message: 'Product removed successfully'
  });
});

// ============== ERROR HANDLING ==============

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada',
    code: 404
  });
});

// Manejo global de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
    code: 500
  });
});

// ============== INICIAR SERVIDOR ==============

app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`\n📍 Endpoints disponibles:`);
  console.log(`   GET    /bp/products              - Obtener todos los productos`);
  console.log(`   GET    /bp/products/:id          - Obtener un producto específico`);
  console.log(`   GET    /bp/products/verification/:id - Verificar si existe un ID`);
  console.log(`   POST   /bp/products              - Crear un nuevo producto`);
  console.log(`   PUT    /bp/products/:id          - Actualizar un producto`);
  console.log(`   DELETE /bp/products/:id          - Eliminar un producto`);
  console.log(`\n✔️ Backend listo para conectar con Angular`);
});
