const pool = require("./database");

const Task = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM task");
    return rows;
  },

  getByEmployeeId: async (employeeId) => {
    const [rows] = await pool.query(
      "SELECT * FROM task WHERE employee_id = ?",
      [employeeId]
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM task WHERE task_id = ?",
      [id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { employee_id, task_name, task_date, status } = data;
    const [result] = await pool.query(
      "INSERT INTO task (employee_id, task_name, task_date, status) VALUES (?, ?, ?, ?)",
      [employee_id, task_name, task_date, status || 'Not Assigned']
    );
    return result;
  },

  update: async (id, data) => {
    const { task_name, task_date, status } = data;
    const [result] = await pool.query(
      "UPDATE task SET task_name = ?, task_date = ?, status = ? WHERE task_id = ?",
      [task_name, task_date, status, id]
    );
    return result;
  },

  updateStatus: async (id, status) => {
    const [result] = await pool.query(
      "UPDATE task SET status = ? WHERE task_id = ?",
      [status, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM task WHERE task_id = ?",
      [id]
    );
    return result;
  },
};

module.exports = Task;
