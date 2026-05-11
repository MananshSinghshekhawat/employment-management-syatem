const Signup = require("../modals/Signup");

const getAllUsers = async (req, res) => {
  try {
    const users = await Signup.getAll();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Signup.getById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User with id ${id} not found`,
      });
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user",
      error: error.message,
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { id, name, email_id, password, phone } = req.body;

    if (!id || !name || !email_id || !password) {
      return res.status(400).json({
        success: false,
        message: "id, name, email_id, and password are required fields",
      });
    }

    const existingById = await Signup.getById(id);
    if (existingById) {
      return res.status(409).json({
        success: false,
        message: `User with id ${id} already exists`,
      });
    }

    const existingByEmail = await Signup.getByEmail(email_id);
    if (existingByEmail) {
      return res.status(409).json({
        success: false,
        message: `User with email ${email_id} already exists`,
      });
    }

    await Signup.create({ id, name, email_id, password, phone });

    const newUser = await Signup.getById(id);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to register user",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email_id, password, phone } = req.body;

    const existing = await Signup.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `User with id ${id} not found`,
      });
    }

    const existingFull = await Signup.getByEmail(existing.email_id);

    await Signup.update(id, {
      name: name || existing.name,
      email_id: email_id || existing.email_id,
      password: password !== undefined ? password : existingFull.password,
      phone: phone !== undefined ? phone : existing.phone,
    });

    const updated = await Signup.getById(id);
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update user",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await Signup.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `User with id ${id} not found`,
      });
    }

    await Signup.delete(id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: existing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
