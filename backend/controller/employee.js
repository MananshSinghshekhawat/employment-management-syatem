const Employee = require("../modals/Employee");

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.getAll();
    res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch employees",
      error: error.message,
    });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.getById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: `Employee with id ${id} not found`,
      });
    }
    res.status(200).json({
      success: true,
      message: "Employee fetched successfully",
      data: employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch employee",
      error: error.message,
    });
  }
};

const createEmployee = async (req, res) => {
  try {
    const { employee_id, employee_name, phone, employee_emailid, department, employee_salary, address } = req.body;

    if (!employee_id || !phone || !employee_emailid) {
      return res.status(400).json({
        success: false,
        message: "employee_id, phone, and employee_emailid are required fields",
      });
    }

    if (phone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits",
      });
    }

    const existing = await Employee.getById(employee_id);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Employee with id ${employee_id} already exists`,
      });
    }

    await Employee.create({ employee_id, employee_name, phone, employee_emailid, department, employee_salary, address });

    const newEmployee = await Employee.getById(employee_id);
    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: newEmployee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create employee",
      error: error.message,
    });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { employee_name, phone, employee_emailid, department, employee_salary, address } = req.body;

    const existing = await Employee.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Employee with id ${id} not found`,
      });
    }

    if (phone && phone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits",
      });
    }

    await Employee.update(id, {
      employee_name: employee_name || existing.employee_name,
      phone: phone || existing.phone,
      employee_emailid: employee_emailid || existing.employee_emailid,
      department: department || existing.department,
      employee_salary: employee_salary !== undefined ? employee_salary : existing.employee_salary,
      address: address !== undefined ? address : existing.address,
    });

    const updated = await Employee.getById(id);
    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update employee",
      error: error.message,
    });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await Employee.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Employee with id ${id} not found`,
      });
    }

    await Employee.delete(id);
    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      data: existing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete employee",
      error: error.message,
    });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
