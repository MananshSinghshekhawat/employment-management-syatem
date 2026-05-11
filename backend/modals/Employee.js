const pool = require("./database");

const Employee = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM employee");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM employee WHERE employee_id = ?",
      [id]
    );
    return rows[0];
  },

  create: async (data) => {
    const { employee_id, employee_name, phone, employee_emailid, department, employee_salary, address } = data;
    const [result] = await pool.query(
      "INSERT INTO employee (employee_id, employee_name, phone, employee_emailid, department, employee_salary, address) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [employee_id, employee_name, phone, employee_emailid, department, employee_salary, address]
    );
    return result;
  },

  update: async (id, data) => {
    const { employee_name, phone, employee_emailid, department, employee_salary, address } = data;
    const [result] = await pool.query(
      "UPDATE employee SET employee_name = ?, phone = ?, employee_emailid = ?, department = ?, employee_salary = ?, address = ? WHERE employee_id = ?",
      [employee_name, phone, employee_emailid, department, employee_salary, address, id]
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM employee WHERE employee_id = ?",
      [id]
    );
    return result;
  },
};

module.exports = Employee;
