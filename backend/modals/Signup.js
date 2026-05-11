const pool = require("./database");

const Signup = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT id, name, email_id, phone FROM signup");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT id, name, email_id, phone FROM signup WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  getByEmail: async (email_id) => {
    const [rows] = await pool.query(
      "SELECT * FROM signup WHERE email_id = ?",
      [email_id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { id, name, email_id, password, phone } = data;
    const [result] = await pool.query(
      "INSERT INTO signup (id, name, email_id, password, phone) VALUES (?, ?, ?, ?, ?)",
      [id, name, email_id, password, phone]
    );
    return result;
  },

  update: async (id, data) => {
    const { name, email_id, password, phone } = data;
    const [result] = await pool.query(
      "UPDATE signup SET name = ?, email_id = ?, password = ?, phone = ? WHERE id = ?",
      [name, email_id, password, phone, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query("DELETE FROM signup WHERE id = ?", [id]);
    return result;
  },
};

module.exports = Signup;
