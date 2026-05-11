import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { logoutUser, getAllEmployees, createEmployee, deleteEmployee, updateEmployee, createAttendance, getAllAttendance, createTask, getAllTasks, deleteTask, updateTask, createLeaveRequest, getAllLeaveRequests, deleteLeaveRequest, updateLeaveRequest, createHoliday, getAllHolidays, deleteHoliday, updateHoliday } from "../service_api/api";
import bgImage from "../assets/download.jpg";
import SearchFilter from "../components/SearchFilter";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./Dashboard.css";


const schema = yup.object().shape({
  employee_id: yup.number().typeError("Employee ID must be a number").required("Employee ID is required").positive().integer(),
  employee_name: yup.string().required("Employee Name is required").min(2, "Name is too short"),
  phone: yup.string().required("Phone number is required").matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
  employee_emailid: yup.string().email("Invalid email format").required("Email is required"),
  department: yup.string().required("Department is required"),
  employee_salary: yup.number().typeError("Salary must be a number").required("Salary is required").positive("Salary must be positive"),
  address: yup.string().notRequired(),
});

const attendanceSchema = yup.object().shape({
  employee_id: yup.number().typeError("Employee ID must be a number").required("Employee ID is required").positive().integer(),
  attendance_date: yup.string().required("Attendance Date is required"),
  status: yup.string().oneOf(['Present', 'Absent', 'Leave', 'Half-Day']).required("Status is required")
});

const taskSchema = yup.object().shape({
  employee_id: yup.number().typeError("Employee ID must be a number").required("Employee ID is required").positive().integer(),
  task_name: yup.string().required("Task name is required"),
  task_date: yup.string().required("Task date is required"),
  status: yup.string().oneOf(['Assigned', 'Pending', 'Completed', 'Not Assigned', 'Not Completed']).default('Not Assigned')
});

const leaveRequestSchema = yup.object().shape({
  employee_id: yup.number().typeError("Employee ID must be a number").required("Employee ID is required").positive().integer(),
  leave_type: yup.string().oneOf(['Sick', 'Casual', 'Paid']).required("Leave type is required"),
  start_date: yup.string().required("Start date is required"),
  end_date: yup.string().required("End date is required"),
  reason: yup.string().notRequired(),
  status: yup.string().oneOf(['Pending', 'Approved', 'Rejected']).default('Pending')
});

const holidaySchema = yup.object().shape({
  holiday_name: yup.string().required("Holiday name is required"),
  holiday_date: yup.string().required("Holiday date is required"),
  holiday_type: yup.string().oneOf(['National', 'Festival', 'Company', 'Optional']).required("Holiday type is required"),
  description: yup.string().notRequired()
});

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isHolidayModalOpen, setIsHolidayModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState("employees");
  const [employees, setEmployees] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [viewTask, setViewTask] = useState(null);
  const [viewLeave, setViewLeave] = useState(null);
  const [viewHoliday, setViewHoliday] = useState(null);
  const [editEmployee, setEditEmployee] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [editLeave, setEditLeave] = useState(null);
  const [editHoliday, setEditHoliday] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");


  const { register, handleSubmit, formState: { errors }, reset, isSubmitting } = useForm({
    resolver: yupResolver(schema)
  });

  const { register: registerAtt, handleSubmit: handleSubmitAtt, formState: { errors: errorsAtt }, reset: resetAtt, isSubmitting: isSubmittingAtt } = useForm({
    resolver: yupResolver(attendanceSchema)
  });

  const { register: registerTask, handleSubmit: handleSubmitTask, formState: { errors: errorsTask }, reset: resetTask, isSubmitting: isSubmittingTask } = useForm({
    resolver: yupResolver(taskSchema)
  });

  const { register: registerLeave, handleSubmit: handleSubmitLeave, formState: { errors: errorsLeave }, reset: resetLeave, isSubmitting: isSubmittingLeave } = useForm({
    resolver: yupResolver(leaveRequestSchema)
  });

  const { register: registerHoliday, handleSubmit: handleSubmitHoliday, formState: { errors: errorsHoliday }, reset: resetHoliday, isSubmitting: isSubmittingHoliday } = useForm({
    resolver: yupResolver(holidaySchema)
  });

  useEffect(() => {
    fetchEmployees();
    fetchAttendances();
    fetchTasks();
    fetchLeaves();
    fetchHolidays();
  }, []);

  const fetchHolidays = async () => {
    try {
      const res = await getAllHolidays();
      if (res.data.success) {
        setHolidays(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load holidays", err);
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await getAllLeaveRequests();
      if (res.data.success) {
        setLeaves(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load leave requests", err);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await getAllTasks();
      if (res.data.success) {
        setTasks(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load tasks", err);
    }
  };

  const fetchAttendances = async () => {
    try {
      const res = await getAllAttendance();
      if (res.data.success) {
        setAttendances(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load attendance", err);
    }
  };

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await getAllEmployees();
      if (res.data.success) {
        setEmployees(res.data.data);
      }
    } catch (err) {
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser({ email_id: user.email_id });
      localStorage.removeItem("user");
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (err) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const onSubmitForm = async (data) => {
    try {
      const res = await createEmployee(data);
      if (res.data.success) {
        toast.success("Employee added successfully!");
        setIsModalOpen(false);
        reset();
        fetchEmployees();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add employee");
    }
  };

  const onSubmitAttendance = async (data) => {
    try {
      const res = await createAttendance(data);
      if (res.data.success) {
        toast.success("Attendance marked successfully!");
        setIsAttendanceModalOpen(false);
        resetAtt();
        fetchAttendances();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to mark attendance");
    }
  };

  const onSubmitTask = async (data) => {
    try {
      const res = await createTask(data);
      if (res.data.success) {
        toast.success("Task assigned successfully!");
        setIsTaskModalOpen(false);
        resetTask();
        fetchTasks();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to assign task");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        const res = await deleteEmployee(id);
        if (res.data.success) {
          toast.success("Employee deleted successfully");
          fetchEmployees();
        }
      } catch (err) {
        toast.error("Failed to delete employee");
      }
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        const res = await deleteTask(id);
        if (res.data.success) {
          toast.success("Task deleted successfully");
          fetchTasks();
        }
      } catch (err) {
        toast.error("Failed to delete task");
      }
    }
  };

  const onSubmitLeave = async (data) => {
    try {
      const res = await createLeaveRequest(data);
      if (res.data.success) {
        toast.success("Leave request created successfully!");
        setIsLeaveModalOpen(false);
        resetLeave();
        fetchLeaves();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create leave request");
    }
  };

  const handleDeleteLeave = async (id) => {
    if (window.confirm("Are you sure you want to delete this leave request?")) {
      try {
        const res = await deleteLeaveRequest(id);
        if (res.data.success) {
          toast.success("Leave request deleted successfully");
          fetchLeaves();
        }
      } catch (err) {
        toast.error("Failed to delete leave request");
      }
    }
  };

  const onSubmitHoliday = async (data) => {
    try {
      const res = await createHoliday(data);
      if (res.data.success) {
        toast.success("Holiday added successfully!");
        setIsHolidayModalOpen(false);
        resetHoliday();
        fetchHolidays();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add holiday");
    }
  };

  const handleDeleteHoliday = async (id) => {
    if (window.confirm("Are you sure you want to delete this holiday?")) {
      try {
        const res = await deleteHoliday(id);
        if (res.data.success) {
          toast.success("Holiday deleted successfully");
          fetchHolidays();
        }
      } catch (err) {
        toast.error("Failed to delete holiday");
      }
    }
  };

  const handleEditEmployee = async (e) => {
    e.preventDefault();
    try {
      const res = await updateEmployee(editEmployee.employee_id, editEmployee);
      if (res.data.success) {
        toast.success("Employee updated successfully!");
        setEditEmployee(null);
        fetchEmployees();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update employee");
    }
  };

  const handleEditTask = async (e) => {
    e.preventDefault();
    try {
      const res = await updateTask(editTask.task_id, {
        task_name: editTask.task_name,
        task_date: editTask.task_date?.split('T')[0],
        status: editTask.status
      });
      if (res.data.success) {
        toast.success("Task updated successfully!");
        setEditTask(null);
        fetchTasks();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleEditLeave = async (e) => {
    e.preventDefault();
    try {
      const res = await updateLeaveRequest(editLeave.leave_id, {
        leave_type: editLeave.leave_type,
        start_date: editLeave.start_date?.split('T')[0],
        end_date: editLeave.end_date?.split('T')[0],
        reason: editLeave.reason,
        status: editLeave.status
      });
      if (res.data.success) {
        toast.success("Leave request updated successfully!");
        setEditLeave(null);
        fetchLeaves();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update leave request");
    }
  };

  const handleEditHoliday = async (e) => {
    e.preventDefault();
    try {
      const res = await updateHoliday(editHoliday.holiday_id, {
        holiday_name: editHoliday.holiday_name,
        holiday_date: editHoliday.holiday_date?.split('T')[0],
        holiday_type: editHoliday.holiday_type,
        description: editHoliday.description
      });
      if (res.data.success) {
        toast.success("Holiday updated successfully!");
        setEditHoliday(null);
        fetchHolidays();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update holiday");
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    if (filterType === "all") {
      return (
        emp.employee_name.toLowerCase().includes(term) ||
        emp.employee_emailid.toLowerCase().includes(term) ||
        String(emp.employee_id).includes(term) ||
        emp.department.toLowerCase().includes(term)
      );
    }
    if (filterType === "id") return String(emp.employee_id).includes(term);
    if (filterType === "email") return emp.employee_emailid.toLowerCase().includes(term);
    if (filterType === "department") return emp.department.toLowerCase().includes(term);
    return true;
  });

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="dashboard-overlay"></div>

      <div className="dashboard-content">
        <header className="dashboard-header">
          <div className="header-left"></div>
          <div className="header-center">
            <h1>Employee Management System</h1>
          </div>
          <div className="header-right">
            <div className={`profile-section ${isProfileOpen ? "open" : ""}`} onClick={() => setIsProfileOpen(!isProfileOpen)}>
              <div className="profile-btn">
                <div className="profile-icon">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <span>Profile</span>
              </div>
              <div className="profile-dropdown" onClick={(e) => e.stopPropagation()}>
                <div className="dropdown-name">{user.name || "User"}</div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{user.email_id}</div>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            </div>
          </div>
        </header>

        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterType={filterType}
          setFilterType={setFilterType}
        />

        <main className="dashboard-main">

          <aside className="sidebar">
            <button className="add-emp-btn" onClick={() => setCurrentView("employees")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              All Employees
            </button>
            <button className="add-emp-btn" onClick={() => setIsModalOpen(true)} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Employee
            </button>
            <button className="add-emp-btn" onClick={() => setIsAttendanceModalOpen(true)} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Attendance
            </button>
            <button className="add-emp-btn" onClick={() => setCurrentView("tasks")} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                <path d="M14 3v5h5M16 13H8M16 17H8M10 9H8" />
              </svg>
              Tasks
            </button>
            <button className="add-emp-btn" onClick={() => setCurrentView("leaves")} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Leaves
            </button>
            <button className="add-emp-btn" onClick={() => setCurrentView("holidays")} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Holidays
            </button>
            <button className="add-emp-btn" onClick={() => setCurrentView("profile")} style={{ marginTop: '10px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              My Profile
            </button>
          </aside>

          {currentView === "employees" ? (
            <div className="table-container">
            {loading ? (
              <div className="loading-table">Loading employees...</div>
            ) : filteredEmployees.length === 0 ? (
              <div className="loading-table">
                {searchTerm ? "No employees found matching your search." : "No employees found. Add one!"}
              </div>
            ) : (
              <table className="emp-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Address</th>
                    <th>Attendance</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.employee_id}>
                      <td>{emp.employee_id}</td>
                      <td>{emp.employee_name}</td>
                      <td>{emp.employee_emailid}</td>
                      <td>{emp.phone}</td>
                      <td>{emp.department}</td>
                      <td>₹{emp.employee_salary}</td>
                      <td>{emp.address || "-"}</td>
                      <td>
                        <span className={`status-badge ${attendances.filter(a => a.employee_id === emp.employee_id).sort((a,b) => new Date(b.attendance_date) - new Date(a.attendance_date))[0]?.status.toLowerCase() || 'unmarked'}`}>
                          {attendances.filter(a => a.employee_id === emp.employee_id).sort((a,b) => new Date(b.attendance_date) - new Date(a.attendance_date))[0]?.status || "Not Marked"}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn view-btn" title="View" onClick={() => setViewEmployee(emp)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                          <button className="icon-btn edit-btn" title="Edit" onClick={() => setEditEmployee({...emp})}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /></svg>
                          </button>
                          <button className="icon-btn delete-btn" title="Delete" onClick={() => handleDelete(emp.employee_id)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          ) : currentView === "tasks" ? (
            <div className="table-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h2 style={{ color: 'white', margin: 0 }}>Tasks List</h2>
                <button className="submit-btn" style={{ width: 'auto', padding: '10px 20px', margin: 0 }} onClick={() => setIsTaskModalOpen(true)}>Assign New Task</button>
              </div>
              <table className="emp-table">
                <thead>
                  <tr>
                    <th>Task ID</th>
                    <th>Employee ID</th>
                    <th>Task Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.length > 0 ? tasks.map(task => (
                    <tr key={task.task_id}>
                      <td>{task.task_id}</td>
                      <td>{task.employee_id}</td>
                      <td>{task.task_name}</td>
                      <td>{new Date(task.task_date).toLocaleDateString()}</td>
                      <td><span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn view-btn" title="View" onClick={() => setViewTask(task)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                          <button className="icon-btn edit-btn" title="Edit" onClick={() => setEditTask({...task, task_date: task.task_date?.split('T')[0]})}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /></svg>
                          </button>
                          <button className="icon-btn delete-btn" title="Delete" onClick={() => handleDeleteTask(task.task_id)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center' }}>No tasks found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : currentView === "leaves" ? (
            <div className="table-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h2 style={{ color: 'white', margin: 0 }}>Leave Requests</h2>
                <button className="submit-btn" style={{ width: 'auto', padding: '10px 20px', margin: 0 }} onClick={() => setIsLeaveModalOpen(true)}>Request Leave</button>
              </div>
              <table className="emp-table">
                <thead>
                  <tr>
                    <th>Leave ID</th>
                    <th>Employee ID</th>
                    <th>Type</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.length > 0 ? leaves.map(leave => (
                    <tr key={leave.leave_id}>
                      <td>{leave.leave_id}</td>
                      <td>{leave.employee_id}</td>
                      <td>{leave.leave_type}</td>
                      <td>{new Date(leave.start_date).toLocaleDateString()}</td>
                      <td>{new Date(leave.end_date).toLocaleDateString()}</td>
                      <td><span className={`status-badge ${leave.status.toLowerCase()}`}>{leave.status}</span></td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn view-btn" title="View" onClick={() => setViewLeave(leave)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                          <button className="icon-btn edit-btn" title="Edit" onClick={() => setEditLeave({...leave, start_date: leave.start_date?.split('T')[0], end_date: leave.end_date?.split('T')[0]})}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /></svg>
                          </button>
                          <button className="icon-btn delete-btn" title="Delete" onClick={() => handleDeleteLeave(leave.leave_id)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center' }}>No leave requests found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : currentView === "holidays" ? (
            <div className="table-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h2 style={{ color: 'white', margin: 0 }}>Holidays</h2>
                <button className="submit-btn" style={{ width: 'auto', padding: '10px 20px', margin: 0 }} onClick={() => setIsHolidayModalOpen(true)}>Add Holiday</button>
              </div>
              <table className="emp-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Holiday Name</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {holidays.length > 0 ? holidays.map(holiday => (
                    <tr key={holiday.holiday_id}>
                      <td>{holiday.holiday_id}</td>
                      <td>{holiday.holiday_name}</td>
                      <td>{new Date(holiday.holiday_date).toLocaleDateString()}</td>
                      <td><span className={`status-badge ${holiday.holiday_type.toLowerCase()}`}>{holiday.holiday_type}</span></td>
                      <td>{holiday.description || "-"}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn view-btn" title="View" onClick={() => setViewHoliday(holiday)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                          <button className="icon-btn edit-btn" title="Edit" onClick={() => setEditHoliday({...holiday, holiday_date: holiday.holiday_date?.split('T')[0]})}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /></svg>
                          </button>
                          <button className="icon-btn delete-btn" title="Delete" onClick={() => handleDeleteHoliday(holiday.holiday_id)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center' }}>No holidays found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : currentView === "profile" ? (() => {
            const loggedInEmp = employees.find(e => e.employee_emailid === user.email_id);
            const empId = loggedInEmp?.employee_id;
            const myAttendances = attendances.filter(a => a.employee_id === empId);
            const myTasks = tasks.filter(t => t.employee_id === empId);
            const myLeaves = leaves.filter(l => l.employee_id === empId);

            const attPresent = myAttendances.filter(a => a.status === 'Present').length;
            const attAbsent = myAttendances.filter(a => a.status === 'Absent').length;
            const attLeave = myAttendances.filter(a => a.status === 'Leave').length;
            const attHalfDay = myAttendances.filter(a => a.status === 'Half-Day').length;
            const attData = [
              { name: 'Present', value: attPresent },
              { name: 'Absent', value: attAbsent },
              { name: 'Leave', value: attLeave },
              { name: 'Half-Day', value: attHalfDay },
            ].filter(d => d.value > 0);

            const leaveApproved = myLeaves.filter(l => l.status === 'Approved').length;
            const leavePending = myLeaves.filter(l => l.status === 'Pending').length;
            const leaveRejected = myLeaves.filter(l => l.status === 'Rejected').length;
            const leaveData = [
              { name: 'Approved', value: leaveApproved },
              { name: 'Pending', value: leavePending },
              { name: 'Rejected', value: leaveRejected },
            ].filter(d => d.value > 0);

            const taskAssigned = myTasks.filter(t => t.status === 'Assigned').length;
            const taskPending = myTasks.filter(t => t.status === 'Pending').length;
            const taskCompleted = myTasks.filter(t => t.status === 'Completed').length;
            const taskNotAssigned = myTasks.filter(t => t.status === 'Not Assigned').length;
            const taskNotCompleted = myTasks.filter(t => t.status === 'Not Completed').length;
            const taskData = [
              { name: 'Assigned', value: taskAssigned },
              { name: 'Pending', value: taskPending },
              { name: 'Completed', value: taskCompleted },
              { name: 'Not Assigned', value: taskNotAssigned },
              { name: 'Not Completed', value: taskNotCompleted },
            ].filter(d => d.value > 0);

            const holidayNational = holidays.filter(h => h.holiday_type === 'National').length;
            const holidayFestival = holidays.filter(h => h.holiday_type === 'Festival').length;
            const holidayCompany = holidays.filter(h => h.holiday_type === 'Company').length;
            const holidayOptional = holidays.filter(h => h.holiday_type === 'Optional').length;
            const holidayData = [
              { name: 'National', value: holidayNational },
              { name: 'Festival', value: holidayFestival },
              { name: 'Company', value: holidayCompany },
              { name: 'Optional', value: holidayOptional },
            ].filter(d => d.value > 0);

            const COLORS_ATT = ['#00C49F', '#FF4444', '#FFBB28', '#8884d8'];
            const COLORS_LEAVE = ['#00C49F', '#FFBB28', '#FF4444'];
            const COLORS_TASK = ['#0088FE', '#FFBB28', '#00C49F', '#8884d8', '#FF4444'];
            const COLORS_HOLIDAY = ['#FF6B6B', '#FECA57', '#48DBFB', '#FF9FF3'];

            return (
              <div className="table-container" style={{ overflow: 'auto' }}>
                <h2 style={{ color: 'white', marginBottom: '20px' }}>My Profile</h2>

                {loggedInEmp ? (
                  <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '16px', padding: '25px', marginBottom: '25px', border: '1px solid rgba(255,255,255,0.15)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                      <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', color: 'white' }}>
                        {loggedInEmp.employee_name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 style={{ color: 'white', margin: 0 }}>{loggedInEmp.employee_name}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.6)', margin: '4px 0 0', fontSize: '14px' }}>{loggedInEmp.employee_emailid}</p>
                        <p style={{ color: 'rgba(255,255,255,0.5)', margin: '2px 0 0', fontSize: '13px' }}>ID: {loggedInEmp.employee_id} &bull; {loggedInEmp.department}</p>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Phone</div>
                        <div style={{ color: 'white', fontWeight: 600, marginTop: '4px' }}>{loggedInEmp.phone}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Salary</div>
                        <div style={{ color: 'white', fontWeight: 600, marginTop: '4px' }}>₹{loggedInEmp.employee_salary}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Address</div>
                        <div style={{ color: 'white', fontWeight: 600, marginTop: '4px' }}>{loggedInEmp.address || 'N/A'}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Department</div>
                        <div style={{ color: 'white', fontWeight: 600, marginTop: '4px' }}>{loggedInEmp.department}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '16px', padding: '25px', marginBottom: '25px', border: '1px solid rgba(255,255,255,0.15)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', color: 'white' }}>
                        {user.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h3 style={{ color: 'white', margin: 0 }}>{user.name || 'User'}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.6)', margin: '4px 0 0', fontSize: '14px' }}>{user.email_id}</p>
                        <p style={{ color: '#FFBB28', margin: '6px 0 0', fontSize: '12px' }}>No employee record linked to this account</p>
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '25px' }}>
                  <div style={{ background: 'rgba(0,196,159,0.15)', borderRadius: '12px', padding: '18px', textAlign: 'center', border: '1px solid rgba(0,196,159,0.3)' }}>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#00C49F' }}>{myAttendances.length}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Attendance</div>
                  </div>
                  <div style={{ background: 'rgba(0,136,254,0.15)', borderRadius: '12px', padding: '18px', textAlign: 'center', border: '1px solid rgba(0,136,254,0.3)' }}>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#0088FE' }}>{myTasks.length}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Tasks</div>
                  </div>
                  <div style={{ background: 'rgba(255,187,40,0.15)', borderRadius: '12px', padding: '18px', textAlign: 'center', border: '1px solid rgba(255,187,40,0.3)' }}>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#FFBB28' }}>{myLeaves.length}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Leaves</div>
                  </div>
                  <div style={{ background: 'rgba(255,107,107,0.15)', borderRadius: '12px', padding: '18px', textAlign: 'center', border: '1px solid rgba(255,107,107,0.3)' }}>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#FF6B6B' }}>{holidays.length}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Holidays</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <h3 style={{ color: 'white', margin: '0 0 10px', fontSize: '16px', textAlign: 'center' }}>Attendance Overview</h3>
                    {attData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie data={attData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {attData.map((entry, index) => (<Cell key={`cell-att-${index}`} fill={COLORS_ATT[index % COLORS_ATT.length]} />))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                          <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (<p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '40px 0' }}>No attendance data</p>)}
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <h3 style={{ color: 'white', margin: '0 0 10px', fontSize: '16px', textAlign: 'center' }}>Leave Requests</h3>
                    {leaveData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie data={leaveData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {leaveData.map((entry, index) => (<Cell key={`cell-leave-${index}`} fill={COLORS_LEAVE[index % COLORS_LEAVE.length]} />))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                          <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (<p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '40px 0' }}>No leave data</p>)}
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <h3 style={{ color: 'white', margin: '0 0 10px', fontSize: '16px', textAlign: 'center' }}>Tasks Overview</h3>
                    {taskData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie data={taskData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {taskData.map((entry, index) => (<Cell key={`cell-task-${index}`} fill={COLORS_TASK[index % COLORS_TASK.length]} />))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                          <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (<p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '40px 0' }}>No task data</p>)}
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <h3 style={{ color: 'white', margin: '0 0 10px', fontSize: '16px', textAlign: 'center' }}>Holidays by Type</h3>
                    {holidayData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie data={holidayData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {holidayData.map((entry, index) => (<Cell key={`cell-hol-${index}`} fill={COLORS_HOLIDAY[index % COLORS_HOLIDAY.length]} />))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff' }} />
                          <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (<p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '40px 0' }}>No holiday data</p>)}
                  </div>
                </div>
              </div>
            );
          })() : null}
        </main>
      </div>


      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Employee</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmit(onSubmitForm)}>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="number" {...register("employee_id")} placeholder="Enter ID" />
                {errors.employee_id && <span className="error-text">{errors.employee_id.message}</span>}
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <input type="text" {...register("employee_name")} placeholder="Enter name" />
                {errors.employee_name && <span className="error-text">{errors.employee_name.message}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" {...register("employee_emailid")} placeholder="Enter email" />
                {errors.employee_emailid && <span className="error-text">{errors.employee_emailid.message}</span>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" {...register("phone")} placeholder="10 digit phone number" />
                {errors.phone && <span className="error-text">{errors.phone.message}</span>}
              </div>

              <div className="form-group">
                <label>Department</label>
                <input type="text" {...register("department")} placeholder="e.g. IT, HR, Sales" />
                {errors.department && <span className="error-text">{errors.department.message}</span>}
              </div>

              <div className="form-group">
                <label>Salary</label>
                <input type="number" {...register("employee_salary")} placeholder="Enter salary amount" />
                {errors.employee_salary && <span className="error-text">{errors.employee_salary.message}</span>}
              </div>

              <div className="form-group">
                <label>Address (Optional)</label>
                <input type="text" {...register("address")} placeholder="Enter address" />
                {errors.address && <span className="error-text">{errors.address.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Employee"}
              </button>
            </form>
          </div>
        </div>
      )}

      {isAttendanceModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAttendanceModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Mark Attendance</h2>
              <button className="close-btn" onClick={() => setIsAttendanceModalOpen(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmitAtt(onSubmitAttendance)}>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="number" {...registerAtt("employee_id")} placeholder="Enter ID" />
                {errorsAtt.employee_id && <span className="error-text">{errorsAtt.employee_id.message}</span>}
              </div>

              <div className="form-group">
                <label>Attendance Date</label>
                <input type="date" {...registerAtt("attendance_date")} />
                {errorsAtt.attendance_date && <span className="error-text">{errorsAtt.attendance_date.message}</span>}
              </div>

              <div className="form-group">
                <label>Status</label>
                <select {...registerAtt("status")} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="" style={{ color: '#000' }}>Select Status</option>
                  <option value="Present" style={{ color: '#000' }}>Present</option>
                  <option value="Absent" style={{ color: '#000' }}>Absent</option>
                  <option value="Leave" style={{ color: '#000' }}>Leave</option>
                  <option value="Half-Day" style={{ color: '#000' }}>Half-Day</option>
                </select>
                {errorsAtt.status && <span className="error-text">{errorsAtt.status.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmittingAtt}>
                {isSubmittingAtt ? "Submitting..." : "Submit Attendance"}
              </button>
            </form>
          </div>
        </div>
      )}

      {isTaskModalOpen && (
        <div className="modal-overlay" onClick={() => setIsTaskModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Assign New Task</h2>
              <button className="close-btn" onClick={() => setIsTaskModalOpen(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmitTask(onSubmitTask)}>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="number" {...registerTask("employee_id")} placeholder="Enter ID" />
                {errorsTask.employee_id && <span className="error-text">{errorsTask.employee_id.message}</span>}
              </div>

              <div className="form-group">
                <label>Task Name</label>
                <input type="text" {...registerTask("task_name")} placeholder="Enter Task Name" />
                {errorsTask.task_name && <span className="error-text">{errorsTask.task_name.message}</span>}
              </div>

              <div className="form-group">
                <label>Task Date</label>
                <input type="date" {...registerTask("task_date")} />
                {errorsTask.task_date && <span className="error-text">{errorsTask.task_date.message}</span>}
              </div>

              <div className="form-group">
                <label>Status</label>
                <select {...registerTask("status")} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="Not Assigned" style={{color: '#000'}}>Not Assigned</option>
                  <option value="Assigned" style={{color: '#000'}}>Assigned</option>
                  <option value="Pending" style={{color: '#000'}}>Pending</option>
                  <option value="Completed" style={{color: '#000'}}>Completed</option>
                  <option value="Not Completed" style={{color: '#000'}}>Not Completed</option>
                </select>
                {errorsTask.status && <span className="error-text">{errorsTask.status.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmittingTask}>
                {isSubmittingTask ? "Assigning..." : "Assign Task"}
              </button>
            </form>
          </div>
        </div>
      )}

      {isLeaveModalOpen && (
        <div className="modal-overlay" onClick={() => setIsLeaveModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Request Leave</h2>
              <button className="close-btn" onClick={() => setIsLeaveModalOpen(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmitLeave(onSubmitLeave)}>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="number" {...registerLeave("employee_id")} placeholder="Enter ID" />
                {errorsLeave.employee_id && <span className="error-text">{errorsLeave.employee_id.message}</span>}
              </div>

              <div className="form-group">
                <label>Leave Type</label>
                <select {...registerLeave("leave_type")} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="" style={{color: '#000'}}>Select Leave Type</option>
                  <option value="Sick" style={{color: '#000'}}>Sick</option>
                  <option value="Casual" style={{color: '#000'}}>Casual</option>
                  <option value="Paid" style={{color: '#000'}}>Paid</option>
                </select>
                {errorsLeave.leave_type && <span className="error-text">{errorsLeave.leave_type.message}</span>}
              </div>

              <div className="form-group">
                <label>Start Date</label>
                <input type="date" {...registerLeave("start_date")} />
                {errorsLeave.start_date && <span className="error-text">{errorsLeave.start_date.message}</span>}
              </div>

              <div className="form-group">
                <label>End Date</label>
                <input type="date" {...registerLeave("end_date")} />
                {errorsLeave.end_date && <span className="error-text">{errorsLeave.end_date.message}</span>}
              </div>

              <div className="form-group">
                <label>Reason (Optional)</label>
                <input type="text" {...registerLeave("reason")} placeholder="Enter reason" />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select {...registerLeave("status")} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="Pending" style={{color: '#000'}}>Pending</option>
                  <option value="Approved" style={{color: '#000'}}>Approved</option>
                  <option value="Rejected" style={{color: '#000'}}>Rejected</option>
                </select>
                {errorsLeave.status && <span className="error-text">{errorsLeave.status.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmittingLeave}>
                {isSubmittingLeave ? "Submitting..." : "Submit Leave Request"}
              </button>
            </form>
          </div>
        </div>
      )}

      {isHolidayModalOpen && (
        <div className="modal-overlay" onClick={() => setIsHolidayModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Holiday</h2>
              <button className="close-btn" onClick={() => setIsHolidayModalOpen(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmitHoliday(onSubmitHoliday)}>
              <div className="form-group">
                <label>Holiday Name</label>
                <input type="text" {...registerHoliday("holiday_name")} placeholder="Enter holiday name" />
                {errorsHoliday.holiday_name && <span className="error-text">{errorsHoliday.holiday_name.message}</span>}
              </div>

              <div className="form-group">
                <label>Holiday Date</label>
                <input type="date" {...registerHoliday("holiday_date")} />
                {errorsHoliday.holiday_date && <span className="error-text">{errorsHoliday.holiday_date.message}</span>}
              </div>

              <div className="form-group">
                <label>Holiday Type</label>
                <select {...registerHoliday("holiday_type")} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="" style={{color: '#000'}}>Select Type</option>
                  <option value="National" style={{color: '#000'}}>National</option>
                  <option value="Festival" style={{color: '#000'}}>Festival</option>
                  <option value="Company" style={{color: '#000'}}>Company</option>
                  <option value="Optional" style={{color: '#000'}}>Optional</option>
                </select>
                {errorsHoliday.holiday_type && <span className="error-text">{errorsHoliday.holiday_type.message}</span>}
              </div>

              <div className="form-group">
                <label>Description (Optional)</label>
                <input type="text" {...registerHoliday("description")} placeholder="Enter description" />
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmittingHoliday}>
                {isSubmittingHoliday ? "Adding..." : "Add Holiday"}
              </button>
            </form>
          </div>
        </div>
      )}

      {viewEmployee && (
        <div className="modal-overlay" onClick={() => setViewEmployee(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Employee Details</h2>
              <button className="close-btn" onClick={() => setViewEmployee(null)}>&times;</button>
            </div>

            <div className="view-details">
              <div className="detail-row"><span>ID:</span> <strong>{viewEmployee.employee_id}</strong></div>
              <div className="detail-row"><span>Name:</span> <strong>{viewEmployee.employee_name}</strong></div>
              <div className="detail-row"><span>Email:</span> <strong>{viewEmployee.employee_emailid}</strong></div>
              <div className="detail-row"><span>Phone:</span> <strong>{viewEmployee.phone}</strong></div>
              <div className="detail-row"><span>Department:</span> <strong>{viewEmployee.department}</strong></div>
              <div className="detail-row"><span>Salary:</span> <strong>₹{viewEmployee.employee_salary}</strong></div>
              <div className="detail-row"><span>Address:</span> <strong>{viewEmployee.address || "N/A"}</strong></div>
            </div>
          </div>
        </div>
      )}

      {viewTask && (
        <div className="modal-overlay" onClick={() => setViewTask(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Task Details</h2>
              <button className="close-btn" onClick={() => setViewTask(null)}>&times;</button>
            </div>

            <div className="view-details">
              <div className="detail-row"><span>Task ID:</span> <strong>{viewTask.task_id}</strong></div>
              <div className="detail-row"><span>Employee ID:</span> <strong>{viewTask.employee_id}</strong></div>
              <div className="detail-row"><span>Task Name:</span> <strong>{viewTask.task_name}</strong></div>
              <div className="detail-row"><span>Date:</span> <strong>{new Date(viewTask.task_date).toLocaleDateString()}</strong></div>
              <div className="detail-row"><span>Status:</span> <strong>{viewTask.status}</strong></div>
            </div>
          </div>
        </div>
      )}

      {viewLeave && (
        <div className="modal-overlay" onClick={() => setViewLeave(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Leave Request Details</h2>
              <button className="close-btn" onClick={() => setViewLeave(null)}>&times;</button>
            </div>

            <div className="view-details">
              <div className="detail-row"><span>Leave ID:</span> <strong>{viewLeave.leave_id}</strong></div>
              <div className="detail-row"><span>Employee ID:</span> <strong>{viewLeave.employee_id}</strong></div>
              <div className="detail-row"><span>Leave Type:</span> <strong>{viewLeave.leave_type}</strong></div>
              <div className="detail-row"><span>Start Date:</span> <strong>{new Date(viewLeave.start_date).toLocaleDateString()}</strong></div>
              <div className="detail-row"><span>End Date:</span> <strong>{new Date(viewLeave.end_date).toLocaleDateString()}</strong></div>
              <div className="detail-row"><span>Reason:</span> <strong>{viewLeave.reason || "N/A"}</strong></div>
              <div className="detail-row"><span>Status:</span> <strong>{viewLeave.status}</strong></div>
            </div>
          </div>
        </div>
      )}

      {viewHoliday && (
        <div className="modal-overlay" onClick={() => setViewHoliday(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Holiday Details</h2>
              <button className="close-btn" onClick={() => setViewHoliday(null)}>&times;</button>
            </div>

            <div className="view-details">
              <div className="detail-row"><span>Holiday ID:</span> <strong>{viewHoliday.holiday_id}</strong></div>
              <div className="detail-row"><span>Name:</span> <strong>{viewHoliday.holiday_name}</strong></div>
              <div className="detail-row"><span>Date:</span> <strong>{new Date(viewHoliday.holiday_date).toLocaleDateString()}</strong></div>
              <div className="detail-row"><span>Type:</span> <strong>{viewHoliday.holiday_type}</strong></div>
              <div className="detail-row"><span>Description:</span> <strong>{viewHoliday.description || "N/A"}</strong></div>
            </div>
          </div>
        </div>
      )}

      {editEmployee && (
        <div className="modal-overlay" onClick={() => setEditEmployee(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Employee</h2>
              <button className="close-btn" onClick={() => setEditEmployee(null)}>&times;</button>
            </div>
            <form onSubmit={handleEditEmployee}>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="number" value={editEmployee.employee_id} disabled style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={editEmployee.employee_name} onChange={(e) => setEditEmployee({...editEmployee, employee_name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={editEmployee.employee_emailid} onChange={(e) => setEditEmployee({...editEmployee, employee_emailid: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" value={editEmployee.phone} onChange={(e) => setEditEmployee({...editEmployee, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input type="text" value={editEmployee.department} onChange={(e) => setEditEmployee({...editEmployee, department: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Salary</label>
                <input type="number" value={editEmployee.employee_salary} onChange={(e) => setEditEmployee({...editEmployee, employee_salary: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" value={editEmployee.address || ""} onChange={(e) => setEditEmployee({...editEmployee, address: e.target.value})} />
              </div>
              <button type="submit" className="submit-btn">Update Employee</button>
            </form>
          </div>
        </div>
      )}

      {editTask && (
        <div className="modal-overlay" onClick={() => setEditTask(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Task</h2>
              <button className="close-btn" onClick={() => setEditTask(null)}>&times;</button>
            </div>
            <form onSubmit={handleEditTask}>
              <div className="form-group">
                <label>Task Name</label>
                <input type="text" value={editTask.task_name} onChange={(e) => setEditTask({...editTask, task_name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Task Date</label>
                <input type="date" value={editTask.task_date} onChange={(e) => setEditTask({...editTask, task_date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={editTask.status} onChange={(e) => setEditTask({...editTask, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="Not Assigned" style={{color: '#000'}}>Not Assigned</option>
                  <option value="Assigned" style={{color: '#000'}}>Assigned</option>
                  <option value="Pending" style={{color: '#000'}}>Pending</option>
                  <option value="Completed" style={{color: '#000'}}>Completed</option>
                  <option value="Not Completed" style={{color: '#000'}}>Not Completed</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Update Task</button>
            </form>
          </div>
        </div>
      )}

      {editLeave && (
        <div className="modal-overlay" onClick={() => setEditLeave(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Leave Request</h2>
              <button className="close-btn" onClick={() => setEditLeave(null)}>&times;</button>
            </div>
            <form onSubmit={handleEditLeave}>
              <div className="form-group">
                <label>Leave Type</label>
                <select value={editLeave.leave_type} onChange={(e) => setEditLeave({...editLeave, leave_type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="Sick" style={{color: '#000'}}>Sick</option>
                  <option value="Casual" style={{color: '#000'}}>Casual</option>
                  <option value="Paid" style={{color: '#000'}}>Paid</option>
                </select>
              </div>
              <div className="form-group">
                <label>Start Date</label>
                <input type="date" value={editLeave.start_date} onChange={(e) => setEditLeave({...editLeave, start_date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input type="date" value={editLeave.end_date} onChange={(e) => setEditLeave({...editLeave, end_date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Reason</label>
                <input type="text" value={editLeave.reason || ""} onChange={(e) => setEditLeave({...editLeave, reason: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={editLeave.status} onChange={(e) => setEditLeave({...editLeave, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="Pending" style={{color: '#000'}}>Pending</option>
                  <option value="Approved" style={{color: '#000'}}>Approved</option>
                  <option value="Rejected" style={{color: '#000'}}>Rejected</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Update Leave Request</button>
            </form>
          </div>
        </div>
      )}

      {editHoliday && (
        <div className="modal-overlay" onClick={() => setEditHoliday(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Holiday</h2>
              <button className="close-btn" onClick={() => setEditHoliday(null)}>&times;</button>
            </div>
            <form onSubmit={handleEditHoliday}>
              <div className="form-group">
                <label>Holiday Name</label>
                <input type="text" value={editHoliday.holiday_name} onChange={(e) => setEditHoliday({...editHoliday, holiday_name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Holiday Date</label>
                <input type="date" value={editHoliday.holiday_date} onChange={(e) => setEditHoliday({...editHoliday, holiday_date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Holiday Type</label>
                <select value={editHoliday.holiday_type} onChange={(e) => setEditHoliday({...editHoliday, holiday_type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '14px', outline: 'none' }}>
                  <option value="National" style={{color: '#000'}}>National</option>
                  <option value="Festival" style={{color: '#000'}}>Festival</option>
                  <option value="Company" style={{color: '#000'}}>Company</option>
                  <option value="Optional" style={{color: '#000'}}>Optional</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <input type="text" value={editHoliday.description || ""} onChange={(e) => setEditHoliday({...editHoliday, description: e.target.value})} />
              </div>
              <button type="submit" className="submit-btn">Update Holiday</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
