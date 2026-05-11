const pool = require("./modals/database");

const createTable = async () => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS attendance (
          attendance_id INT PRIMARY KEY AUTO_INCREMENT,
          employee_id INT NOT NULL,
          attendance_date DATE NOT NULL,
          status ENUM('Present', 'Absent', 'Leave', 'Half-Day') NOT NULL,
          FOREIGN KEY (employee_id) REFERENCES employee(employee_id),
          UNIQUE(employee_id, attendance_date)
      );
    `;
    await pool.query(query);
    console.log("Attendance table created successfully");
  } catch (error) {
    console.error("Error creating attendance table:", error.message);
  } finally {
    process.exit();
  }
};

createTable();
