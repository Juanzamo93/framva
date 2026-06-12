const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'framva2026';

const login = async (req, res) => {
  const { nombre_usuario, contrasenia } = req.body;
  const ip = req.ip || req.socket?.remoteAddress || '127.0.0.1';

  if (!nombre_usuario || !contrasenia) {
    return res.status(400).json({ message: 'Nombre de usuario y contraseña son requeridos.' });
  }

  let client;
  try {
    client = await pool.connect();

    // 1. AUDITOR ESPECIAL (huascar.zamorano / umsa2026)
    if (nombre_usuario === 'huascar.zamorano') {
      if (contrasenia === 'umsa2026') {
        const payload = {
          id_usuario: null,
          nombre_usuario: 'huascar.zamorano',
          rol: 'AUDITOR'
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

        return res.json({
          token,
          usuario: payload
        });
      } else {
        // Contraseña incorrecta para el auditor especial -> registrar intento fallido
        await client.query('CALL registrar_intento_fallido($1, $2)', [nombre_usuario, ip]);
        return res.status(401).json({ message: 'Credenciales inválidas.' });
      }
    }

    // 2. USUARIOS NORMALES
    const userQuery = `
      SELECT 
        id_usuario, 
        nombre_usuario, 
        contrasenia_hash, 
        id_rol 
      FROM usuario 
      WHERE nombre_usuario = $1 
        AND activo = true
    `;
    const userRes = await client.query(userQuery, [nombre_usuario]);

    if (userRes.rows.length === 0) {
      // Usuario no existe o no está activo -> registrar intento fallido
      await client.query('CALL registrar_intento_fallido($1, $2)', [nombre_usuario, ip]);
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    const user = userRes.rows[0];

    // Comparar contraseña con bcrypt
    const passwordMatch = await bcrypt.compare(contrasenia, user.contrasenia_hash);
    if (!passwordMatch) {
      // Contraseña incorrecta -> registrar intento fallido
      await client.query('CALL registrar_intento_fallido($1, $2)', [nombre_usuario, ip]);
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    // Obtener nombre del rol
    const roleQuery = 'SELECT nombre_rol FROM roles WHERE id_rol = $1';
    const roleRes = await client.query(roleQuery, [user.id_rol]);

    const rol = roleRes.rows.length > 0 ? roleRes.rows[0].nombre_rol : 'CLIENTE';

    const payload = {
      id_usuario: user.id_usuario,
      nombre_usuario: user.nombre_usuario,
      rol: rol
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

    return res.json({
      token,
      usuario: payload
    });

  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({ message: 'Error interno en el servidor.' });
  } finally {
    if (client) {
      client.release();
    }
  }
};

const register = async (req, res) => {
  const { nombre, apellido, ci, email, contrasenia, telefono, nombre_usuario, rol } = req.body;

  if (!nombre || !apellido || !ci || !email || !contrasenia || !nombre_usuario) {
    return res.status(400).json({ message: 'Todos los campos obligatorios son requeridos.' });
  }

  let client;
  try {
    client = await pool.connect();

    // Map role name to id_rol (1 = GESTOR, 2 = CLIENTE)
    let id_rol = 2; // Default to CLIENTE
    if (rol && rol.toUpperCase() === 'GESTOR') {
      id_rol = 1;
    }

    // Hash password with bcrypt
    const contrasenia_hash = await bcrypt.hash(contrasenia, 10);

    const insertQuery = `
      INSERT INTO usuario (id_rol, nombre, apellido, ci, email, contrasenia_hash, telefono, nombre_usuario)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id_usuario, nombre_usuario, email
    `;

    const result = await client.query(insertQuery, [
      id_rol,
      nombre,
      apellido,
      ci,
      email,
      contrasenia_hash,
      telefono || null,
      nombre_usuario
    ]);

    return res.status(201).json({
      message: 'Usuario registrado con éxito.',
      usuario: result.rows[0]
    });

  } catch (error) {
    console.error('Error en register:', error);
    if (error.code === '23505') {
      return res.status(400).json({ message: 'El nombre de usuario, email o CI ya se encuentra registrado.' });
    }
    return res.status(500).json({ message: 'Error interno en el servidor.' });
  } finally {
    if (client) {
      client.release();
    }
  }
};

const me = (req, res) => {
  return res.json(req.user);
};

const logout = (req, res) => {
  return res.json({ message: 'Sesión cerrada' });
};

module.exports = {
  login,
  register,
  me,
  logout
};
