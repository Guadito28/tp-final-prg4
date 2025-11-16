const db = require('../config/db');

// Controlador para tabla Usuarios

async function getAll(req, res) {
  try {
    const [rows] = await db.query('SELECT * FROM Usuarios');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
}

async function getById(req, res) {
  try {
    const id = req.params.id;
    const [rows] = await db.query('SELECT * FROM Usuarios WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'No encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
}

async function createItem(req, res) {
  try {
    const body = req.body;
    const keys = Object.keys(body);
    const values = Object.values(body);
    if (keys.length === 0) return res.status(400).json({ error: 'No hay datos para insertar' });
    const placeholders = keys.map(_ => '?').join(',');
    const sql = "INSERT INTO Usuarios (" + keys.map(k => ''+k+'').join(',') + ") VALUES (" + placeholders + ")";
    const [result] = await db.query(sql, values);
    const [newRow] = await db.query('SELECT * FROM Usuarios WHERE id = ?', [result.insertId]);
    res.status(201).json(newRow[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear' });
  }
}

async function updateItem(req, res) {
  try {
    const id = req.params.id;
    const body = req.body;
    const keys = Object.keys(body);
    const values = Object.values(body);
    if (keys.length === 0) return res.status(400).json({ error: 'No hay datos para actualizar' });
    const setClause = keys.map(k => ''+k+' = ?').join(', ');
    const sql = "UPDATE Usuarios SET " + setClause + " WHERE id = ?";
    await db.query(sql, [...values, id]);
    const [rows] = await db.query('SELECT * FROM Usuarios WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar' });
  }
}

async function deleteItem(req, res) {
  try {
    const id = req.params.id;
    await db.query('DELETE FROM Usuarios WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar' });
  }
}

module.exports = {
  getAll,
  getById,
  createItem,
  updateItem,
  deleteItem
};