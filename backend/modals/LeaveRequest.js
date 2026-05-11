const pool = require("./database");

const LeaveRequest = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM leave_requests");
    return rows;
  },

  getByEmployeeId: async (employeeId) => {
    const [rows] = await pool.query(
      "SELECT * FROM leave_requests WHERE employee_id = ?",
      [employeeId]
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM leave_requests WHERE leave_id = ?",
      [id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { employee_id, leave_type, start_date, end_date, reason, status } = data;
    const [result] = await pool.query(
      "INSERT INTO leave_requests (employee_id, leave_type, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)",
      [employee_id, leave_type, start_date, end_date, reason || null, status || 'Pending']
    );
    return result;
  },

  update: async (id, data) => {
    const { leave_type, start_date, end_date, reason, status } = data;
    const [result] = await pool.query(
      "UPDATE leave_requests SET leave_type = ?, start_date = ?, end_date = ?, reason = ?, status = ? WHERE leave_id = ?",
      [leave_type, start_date, end_date, reason, status, id]
    );
    return result;
  },

  updateStatus: async (id, status) => {
    const [result] = await pool.query(
      "UPDATE leave_requests SET status = ? WHERE leave_id = ?",
      [status, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM leave_requests WHERE leave_id = ?",
      [id]
    );
    return result;
  }
};

module.exports = LeaveRequest;
