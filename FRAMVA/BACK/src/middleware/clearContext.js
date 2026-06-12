module.exports = async (req, res, next) => {
  if (req.dbClient) {
    try {
      await req.dbClient.query("RESET app.nombre_usuario");
      await req.dbClient.query("RESET app.id_usuario");
      await req.dbClient.query("RESET app.rol");
      await req.dbClient.query("RESET app.ip");
    } catch (error) {
      console.error("Error al resetear contexto en clearContext middleware:", error.message);
    } finally {
      req.dbClient.release();
      req.dbClient = null;
    }
  }
  if (next) next();
};
