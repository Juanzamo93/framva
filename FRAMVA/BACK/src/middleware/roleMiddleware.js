module.exports = {
  authorize: (...roles) => {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ message: 'No autenticado.' });
      }

      const userRole = (req.user.rol || '').toUpperCase();
      const authorizedRoles = roles.map(r => r.toUpperCase());

      if (authorizedRoles.includes(userRole)) {
        return next();
      }

      return res.status(403).json({ message: 'Acceso prohibido. Permisos insuficientes.' });
    };
  }
};
