const getCatalog = async (req, res) => {
  const client = req.dbClient;
  try {
    let query = 'SELECT * FROM vw_catalogo_cliente';
    if (req.user && req.user.rol === 'GESTOR') {
      query = 'SELECT * FROM vw_catalogo_gestor';
    }
    const result = await client.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error en getCatalog:', error);
    res.status(500).json({ message: 'Error interno en el servidor.' });
  }
};

const getCatalogDetails = async (req, res) => {
  const client = req.dbClient;
  const { param } = req.params; // Puede ser id_producto (GESTOR) o producto_nombre (CLIENTE/GESTOR)
  try {
    let result;
    const isId = /^\d+$/.test(param);

    if (req.user && req.user.rol === 'GESTOR') {
      if (isId) {
        result = await client.query('SELECT * FROM vw_catalogo_gestor WHERE id_producto = $1', [Number(param)]);
      } else {
        result = await client.query('SELECT * FROM vw_catalogo_gestor WHERE producto_nombre = $1', [param]);
      }
    } else {
      // Para CLIENTE, necesitamos obtener id_variante para que pueda realizar reservas.
      // Consultamos vw_catalogo_gestor cambiando temporalmente el rol de contexto a GESTOR.
      await client.query("SELECT set_config('app.rol', 'GESTOR', false)");
      if (isId) {
        result = await client.query('SELECT * FROM vw_catalogo_gestor WHERE id_producto = $1 AND variante_activo = true', [Number(param)]);
      } else {
        result = await client.query('SELECT * FROM vw_catalogo_gestor WHERE producto_nombre = $1 AND variante_activo = true', [param]);
      }
      // Restauramos el rol a CLIENTE
      const clientRole = req.user?.rol || 'CLIENTE';
      await client.query("SELECT set_config('app.rol', $1, false)", [clientRole]);
    }

    if (!result || result.rows.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado.' });
    }
    res.json(result.rows);
  } catch (error) {
    console.error('Error en getCatalogDetails:', error);
    res.status(500).json({ message: 'Error interno en el servidor.' });
  }
};

module.exports = {
  getCatalog,
  getCatalogDetails
};
