const Signup = require("../modals/Signup");
const Login = require("../modals/Login");

const loginUser = async (req, res) => {
  try {
    const { email_id, password } = req.body;

    if (!email_id || !password) {
      return res.status(400).json({
        success: false,
        message: "email_id and password are required",
      });
    }

    const user = await Signup.getByEmail(email_id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please sign up first",
      });
    }

    if (Number(user.password) !== Number(password)) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    await Login.create({ email_id, password });

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: user.id,
        name: user.name,
        email_id: user.email_id,
        phone: user.phone,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};

const getLoginHistory = async (req, res) => {
  try {
    const logins = await Login.getAll();
    res.status(200).json({
      success: true,
      message: "Login history fetched successfully",
      count: logins.length,
      data: logins,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch login history",
      error: error.message,
    });
  }
};

const logoutUser = async (req, res) => {
  try {
    const { email_id } = req.body;

    if (!email_id) {
      return res.status(400).json({
        success: false,
        message: "email_id is required",
      });
    }

    const loginRecord = await Login.getByEmail(email_id);
    if (!loginRecord) {
      return res.status(404).json({
        success: false,
        message: "No active login session found for this email",
      });
    }

    await Login.delete(email_id);
    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    });
  }
};

module.exports = {
  loginUser,
  getLoginHistory,
  logoutUser,
};
