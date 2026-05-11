const pool = require("./database");

const Attendance = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM attendance");
    return rows;
  },

  getByEmployeeId: async (employeeId) => {
    const [rows] = await pool.query(
      "SELECT * FROM attendance WHERE employee_id = ?",
      [employeeId]
    );
    return rows;
  },
  
  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM attendance WHERE attendance_id = ?",
      [id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { employee_id, attendance_date, status } = data;
    const [result] = await pool.query(
      "INSERT INTO attendance (employee_id, attendance_date, status) VALUES (?, ?, ?)",
      [employee_id, attendance_date, status]
    );
    return result;
  },

  update: async (id, data) => {
    const { status } = data;
    const [result] = await pool.query(
      "UPDATE attendance SET status = ? WHERE attendance_id = ?",
      [status, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM attendance WHERE attendance_id = ?",
      [id]
    );
    return result;
  },
};

module.exports = Attendance;
