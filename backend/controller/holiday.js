const Holiday = require("../modals/Holiday");

exports.getAllHolidays = async (req, res) => {
  try {
    const holidays = await Holiday.getAll();
    res.status(200).json({ success: true, data: holidays });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getHolidayById = async (req, res) => {
  try {
    const holiday = await Holiday.getById(req.params.id);
    if (!holiday) {
      return res.status(404).json({ success: false, message: "Holiday not found" });
    }
    res.status(200).json({ success: true, data: holiday });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getHolidaysByType = async (req, res) => {
  try {
    const holidays = await Holiday.getByType(req.params.type);
    res.status(200).json({ success: true, data: holidays });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createHoliday = async (req, res) => {
  try {
    const { holiday_name, holiday_date, holiday_type, description } = req.body;
    if (!holiday_name || !holiday_date || !holiday_type) {
      return res.status(400).json({ success: false, message: "holiday_name, holiday_date, and holiday_type are required" });
    }

    const validTypes = ['National', 'Festival', 'Company', 'Optional'];
    if (!validTypes.includes(holiday_type)) {
      return res.status(400).json({ success: false, message: `holiday_type must be one of: ${validTypes.join(', ')}` });
    }

    const result = await Holiday.create({ holiday_name, holiday_date, holiday_type, description });
    res.status(201).json({ success: true, message: "Holiday created successfully", id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: "A holiday already exists on this date" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateHoliday = async (req, res) => {
  try {
    const { holiday_name, holiday_date, holiday_type, description } = req.body;
    if (!holiday_name || !holiday_date || !holiday_type) {
      return res.status(400).json({ success: false, message: "holiday_name, holiday_date, and holiday_type are required" });
    }

    const validTypes = ['National', 'Festival', 'Company', 'Optional'];
    if (!validTypes.includes(holiday_type)) {
      return res.status(400).json({ success: false, message: `holiday_type must be one of: ${validTypes.join(', ')}` });
    }

    const result = await Holiday.update(req.params.id, { holiday_name, holiday_date, holiday_type, description });
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Holiday not found" });
    }
    res.status(200).json({ success: true, message: "Holiday updated successfully" });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: "A holiday already exists on this date" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteHoliday = async (req, res) => {
  try {
    const result = await Holiday.delete(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Holiday not found" });
    }
    res.status(200).json({ success: true, message: "Holiday deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
