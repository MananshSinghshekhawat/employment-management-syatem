const pool = require("./modals/database");

const createTable = async () => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS task (
          task_id INT PRIMARY KEY AUTO_INCREMENT,
          employee_id INT NOT NULL,
          task_name VARCHAR(255) NOT NULL,
          task_date DATE NOT NULL,
          status ENUM(
              'Assigned',
              'Pending',
              'Completed',
              'Not Assigned',
              'Not Completed'
          ) DEFAULT 'Not Assigned',
          FOREIGN KEY (employee_id)
          REFERENCES employee(employee_id)
      );
    `;
    await pool.query(query);
    console.log("Task table created successfully");
  } catch (error) {
    console.error("Error creating task table:", error.message);
  } finally {
    process.exit();
  }
};

createTable();
