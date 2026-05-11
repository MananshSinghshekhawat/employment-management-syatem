const pool = require("./modals/database");

const createTable = async () => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS leave_requests (
          leave_id INT PRIMARY KEY AUTO_INCREMENT,
          employee_id INT NOT NULL,
          leave_type ENUM('Sick', 'Casual', 'Paid') NOT NULL,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          reason VARCHAR(255),
          status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
          FOREIGN KEY(employee_id) REFERENCES employee(employee_id)
      );
    `;
    await pool.query(query);
    console.log("leave_requests table created successfully");
  } catch (error) {
    console.error("Error creating leave_requests table:", error.message);
  } finally {
    process.exit();
  }
};

createTable();
