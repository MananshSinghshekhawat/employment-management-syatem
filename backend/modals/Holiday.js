const pool = require("./database");

const Holiday = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM holidays ORDER BY holiday_date ASC");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM holidays WHERE holiday_id = ?",
      [id]
    );
    return rows[0];
  },

  getByType: async (type) => {
    const [rows] = await pool.query(
      "SELECT * FROM holidays WHERE holiday_type = ? ORDER BY holiday_date ASC",
      [type]
    );
    return rows;
  },

  create: async (data) => {
    const { holiday_name, holiday_date, holiday_type, description } = data;
    const [result] = await pool.query(
      "INSERT INTO holidays (holiday_name, holiday_date, holiday_type, description) VALUES (?, ?, ?, ?)",
      [holiday_name, holiday_date, holiday_type, description || null]
    );
    return result;
  },

  update: async (id, data) => {
    const { holiday_name, holiday_date, holiday_type, description } = data;
    const [result] = await pool.query(
      "UPDATE holidays SET holiday_name = ?, holiday_date = ?, holiday_type = ?, description = ? WHERE holiday_id = ?",
      [holiday_name, holiday_date, holiday_type, description, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM holidays WHERE holiday_id = ?",
      [id]
    );
    return result;
  }
};

module.exports = Holiday;
