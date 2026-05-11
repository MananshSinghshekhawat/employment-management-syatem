const pool = require("./database");

const Login = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT email_id FROM login");
    return rows;
  },

  getByEmail: async (email_id) => {
    const [rows] = await pool.query(
      "SELECT * FROM login WHERE email_id = ?",
      [email_id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { email_id, password } = data;
    const [result] = await pool.query(
      "INSERT INTO login (email_id, password) VALUES (?, ?)",
      [email_id, password]
    );
    return result;
  },

  delete: async (email_id) => {
    const [result] = await pool.query("DELETE FROM login WHERE email_id = ?", [
      email_id,
    ]);
    return result;
  },
};

module.exports = Login;
