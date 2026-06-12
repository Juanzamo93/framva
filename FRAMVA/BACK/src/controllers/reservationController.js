const getMyReservations = async (req, res) => {
  const client = req.dbClient;
  try {
    const result = await client.query('SELECT * FROM vw_mis_reservas');
    res.json(result.rows);
  } catch (error) {
    console.error('Error en getMyReservations:', error);
    res.status(500).json({ message: 'Error interno en el servidor.' });
  }
};

const createReservation = async (req, res) => {
  const client = req.dbClient;
  const { id_variante, cantidad } = req.body;

  if (!id_variante || !cantidad) {
    return res.status(400).json({ message: 'id_variante y cantidad son requeridos.' });
  }

  try {
    await client.query('CALL registrar_reserva($1, $2)', [Number(id_variante), Number(cantidad)]);
    res.json({ message: 'Reserva registrada con éxito.' });
  } catch (error) {
    console.error('Error en createReservation:', error);
    res.status(500).json({ message: 'Error al registrar la reserva.', error: error.message });
  }
};

const cancelReservation = async (req, res) => {
  const client = req.dbClient;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: 'ID de reserva es requerido.' });
  }

  try {
    await client.query('CALL cancelar_reserva($1)', [Number(id)]);
    res.json({ message: 'Reserva cancelada con éxito.' });
  } catch (error) {
    console.error('Error en cancelReservation:', error);
    res.status(500).json({ message: 'Error al cancelar la reserva.', error: error.message });
  }
};

const getAllReservations = async (req, res) => {
  const client = req.dbClient;
  try {
    const result = await client.query('SELECT * FROM vw_reservas_gestor');
    res.json(result.rows);
  } catch (error) {
    console.error('Error en getAllReservations:', error);
    res.status(500).json({ message: 'Error interno en el servidor.' });
  }
};

module.exports = {
  getMyReservations,
  createReservation,
  cancelReservation,
  getAllReservations
};
