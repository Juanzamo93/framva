const getAuditLogs = async (req, res) => {
  const client = req.dbClient;
  try {
    const result = await client.query('SELECT * FROM vw_auditor');
    res.json(result.rows);
  } catch (error) {
    console.error('Error en getAuditLogs:', error);
    res.status(500).json({ message: 'Error interno en el servidor.' });
  }
};

module.exports = {
  getAuditLogs
};
