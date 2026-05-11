const pool = require("./modals/database");

async function alterTable() {
  try {
    const connection = await pool.getConnection();
    await connection.query("ALTER TABLE employee ADD COLUMN address VARCHAR(255)");
    console.log("Column added successfully");
    connection.release();
  } catch (err) {
    if (err.code === "ER_DUP_FIELDNAME") {
      console.log("Column already exists");
    } else {
      console.error(err);
    }
  }
  process.exit();
}

alterTable();
