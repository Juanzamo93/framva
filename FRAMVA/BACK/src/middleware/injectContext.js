const { pool } = require('../config/db');

module.exports = async (req, res, next) => {
  let client;
  try {
    client = await pool.connect();
    req.dbClient = client;

    // Obtener información del usuario autenticado (si existe)
    const username = req.user?.nombre_usuario || 'anonymous';
    const userId = req.user?.id_usuario ? String(req.user.id_usuario) : '0';
    const role = req.user?.rol || 'anonymous';
    const ip = req.ip || req.socket?.remoteAddress || '127.0.0.1';

    // Configurar el contexto en la sesión de PostgreSQL
    await client.query("SELECT set_config('app.nombre_usuario', $1, false)", [username]);
    await client.query("SELECT set_config('app.id_usuario', $1, false)", [userId]);
    await client.query("SELECT set_config('app.rol', $1, false)", [role]);
    await client.query("SELECT set_config('app.ip', $1, false)", [ip]);

    // Registrar un listener de finalización como plan de respaldo para evitar fugas de conexiones
    res.on('finish', async () => {
      if (req.dbClient) {
        try {
          await req.dbClient.query("RESET app.nombre_usuario");
          await req.dbClient.query("RESET app.id_usuario");
          await req.dbClient.query("RESET app.rol");
          await req.dbClient.query("RESET app.ip");
        } catch (err) {
          console.error("Error al resetear contexto en evento finish:", err.message);
        } finally {
          req.dbClient.release();
          req.dbClient = null;
        }
      }
    });

    next();
  } catch (error) {
    if (client) {
      client.release();
    }
    next(error);
  }
};
