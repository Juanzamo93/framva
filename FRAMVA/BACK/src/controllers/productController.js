const createProduct = async (req, res) => {
  const client = req.dbClient;
  const { nombre, activo } = req.body;

  if (!nombre) {
    return res.status(400).json({ message: 'Nombre de producto es requerido.' });
  }

  try {
    const act = activo !== undefined ? Boolean(activo) : true;
    await client.query('CALL crear_producto($1, $2)', [nombre, act]);
    res.json({ message: 'Producto creado con éxito.' });
  } catch (error) {
    console.error('Error en createProduct:', error);
    res.status(500).json({ message: 'Error al crear el producto.', error: error.message });
  }
};

const updateProduct = async (req, res) => {
  const client = req.dbClient;
  const { id } = req.params;
  const { nombre, activo } = req.body;

  if (!id) {
    return res.status(400).json({ message: 'ID de producto es requerido.' });
  }

  try {
    const act = activo !== undefined ? Boolean(activo) : null;
    await client.query('CALL actualizar_producto($1, $2, $3)', [Number(id), nombre || null, act]);
    res.json({ message: 'Producto actualizado con éxito.' });
  } catch (error) {
    console.error('Error en updateProduct:', error);
    res.status(500).json({ message: 'Error al actualizar el producto.', error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  const client = req.dbClient;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: 'ID de producto es requerido.' });
  }

  try {
    await client.query('CALL eliminar_producto($1)', [Number(id)]);
    res.json({ message: 'Producto eliminado con éxito.' });
  } catch (error) {
    console.error('Error en deleteProduct:', error);
    res.status(500).json({ message: 'Error al eliminar the producto.', error: error.message });
  }
};

const createVariant = async (req, res) => {
  const client = req.dbClient;
  const { id_producto, talla, color, stock, precio, activo } = req.body;

  if (!id_producto || !talla || !color || stock === undefined || precio === undefined) {
    return res.status(400).json({ message: 'Todos los campos obligatorios son requeridos.' });
  }

  try {
    const act = activo !== undefined ? Boolean(activo) : true;
    await client.query('CALL crear_variante($1, $2, $3, $4, $5, $6)', [
      Number(id_producto),
      talla,
      color,
      Number(stock),
      Number(precio),
      act
    ]);
    res.json({ message: 'Variante creada con éxito.' });
  } catch (error) {
    console.error('Error en createVariant:', error);
    res.status(500).json({ message: 'Error al crear la variante.', error: error.message });
  }
};

const updateVariant = async (req, res) => {
  const client = req.dbClient;
  const { id } = req.params;
  const { id_producto, talla, color, stock, precio, activo } = req.body;

  if (!id) {
    return res.status(400).json({ message: 'ID de variante es requerido.' });
  }

  try {
    const act = activo !== undefined ? Boolean(activo) : null;
    await client.query('CALL actualizar_variante($1, $2, $3, $4, $5, $6, $7)', [
      Number(id),
      id_producto ? Number(id_producto) : null,
      talla || null,
      color || null,
      stock !== undefined ? Number(stock) : null,
      precio !== undefined ? Number(precio) : null,
      act
    ]);
    res.json({ message: 'Variante actualizada con éxito.' });
  } catch (error) {
    console.error('Error en updateVariant:', error);
    res.status(500).json({ message: 'Error al actualizar la variante.', error: error.message });
  }
};

const deleteVariant = async (req, res) => {
  const client = req.dbClient;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: 'ID de variante es requerido.' });
  }

  try {
    await client.query('CALL eliminar_variante($1)', [Number(id)]);
    res.json({ message: 'Variante eliminada con éxito.' });
  } catch (error) {
    console.error('Error en deleteVariant:', error);
    res.status(500).json({ message: 'Error al eliminar la variante.', error: error.message });
  }
};

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  createVariant,
  updateVariant,
  deleteVariant
};
