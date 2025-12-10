import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "./config";
import responseData from "./response";

const Login = () => {
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();

  const loginUserId = localStorage.getItem("loggedUser");
  const [activeTab, setActiveTab] = useState("login");

  const [users, setUsers] = useState({
    loginUser: "",
    password: ""
  });

  const [newUser, setNewUser] = useState({
    createdBy: loginUserId || "",
    loginUser: "",
    userName: "",
    password: "",
    userType: "",
    userRole: "",
    mobile: "",
    email: ""
  });

  const [errors, setErrors] = useState({});

  const switchTab = (tab) => setActiveTab(tab);

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post(BASE_URL + "users/login", users)
      .then((res) => {
        if (res.data.status === responseData.STATUS_SUCCESS) {
          localStorage.setItem("loggedUser", users.loginUser);
          if (res.data.content === "ADMIN") navigate("/Navbar");
          else navigate("/MemberDashboard/" + users.loginUser);
        } else {
          Swal.fire(res.data.errorMsg);
        }
      })
      .catch((err) => console.log(err));

    setUsers({ loginUser: "", password: "" });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!newUser.loginUser.trim()) validationErrors.loginUser = "User ID is required";
    if (!newUser.userName.trim()) validationErrors.userName = "User Name is required";
    if (!newUser.password.trim()) validationErrors.password = "Password is required";
    if (!newUser.userType.trim()) validationErrors.userType = "User Type is required";
    if (!newUser.userRole.trim()) validationErrors.userRole = "User Role is required";
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      axios
        .post(BASE_URL + "users", newUser)
        .then((res) => {
          if (res.data.status === responseData.STATUS_SUCCESS) {
            Swal.fire(res.data.message);
            setNewUser({
              createdBy: loginUserId || "",
              loginUser: "",
              userName: "",
              password: "",
              userType: "",
              userRole: "",
              mobile: "",
              email: ""
            });
            setActiveTab("login");
          } else {
            Swal.fire(res.data.message);
          }
        })
        .catch((err) => console.log(err));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setUsers({ ...users, [name]: value });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <div
        className="p-4 shadow rounded"
        style={{ maxWidth: "450px", width: "100%", backgroundColor: "#fff" }}
      >
        <h2 className="text-center mb-4"> Marketplace</h2>

        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "login" ? "active" : ""}`}
              onClick={() => switchTab("login")}
            >
              Login
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "register" ? "active" : ""}`}
              onClick={() => switchTab("register")}
            >
              Register
            </button>
          </li>
        </ul>

        {/* LOGIN FORM */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin}>
            <div className="mb-2">
              <label>User ID</label>
              <input
                className="form-control form-control-sm"
                type="text"
                name="loginUser"
                value={users.loginUser}
                onChange={handleLoginChange}
              />
            </div>
            <div className="mb-2">
              <label>Password</label>
              <input
                className="form-control form-control-sm"
                type="password"
                name="password"
                value={users.password}
                onChange={handleLoginChange}
              />
            </div>
            <button className="btn btn-primary btn-sm w-100" type="submit">
              Login
            </button>
          </form>
        )}

        {/* REGISTER FORM */}
        {activeTab === "register" && (
          <form onSubmit={handleRegister}>
            <div className="mb-2">
              <label>User ID</label>
              <input
                className="form-control form-control-sm"
                type="text"
                name="loginUser"
                value={newUser.loginUser}
                onChange={handleChange}
              />
              {errors.loginUser && <small className="text-danger">{errors.loginUser}</small>}
            </div>
            <div className="mb-2">
              <label>User Name</label>
              <input
                className="form-control form-control-sm"
                type="text"
                name="userName"
                value={newUser.userName}
                onChange={handleChange}
              />
              {errors.userName && <small className="text-danger">{errors.userName}</small>}
            </div>
            <div className="mb-2">
              <label>Password</label>
              <input
                className="form-control form-control-sm"
                type="password"
                name="password"
                value={newUser.password}
                onChange={handleChange}
              />
              {errors.password && <small className="text-danger">{errors.password}</small>}
            </div>
            <div className="mb-2">
              <label>User Type</label>
              <select
                className="form-select form-select-sm"
                name="userType"
                value={newUser.userType}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Member">Member</option>
              </select>
              {errors.userType && <small className="text-danger">{errors.userType}</small>}
            </div>
            <div className="mb-2">
              <label>User Role</label>
              <select
                className="form-select form-select-sm"
                name="userRole"
                value={newUser.userRole}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="BUYER">BUYER</option>
                <option value="SELLER">SELLER</option>
              </select>
              {errors.userRole && <small className="text-danger">{errors.userRole}</small>}
            </div>
            <div className="mb-2">
              <label>Mobile</label>
              <input
                className="form-control form-control-sm"
                type="text"
                name="mobile"
                value={newUser.mobile}
                onChange={handleChange}
              />
            </div>
            <div className="mb-2">
              <label>Email</label>
              <input
                className="form-control form-control-sm"
                type="email"
                name="email"
                value={newUser.email}
                onChange={handleChange}
              />
            </div>
            <button className="btn btn-success btn-sm w-100" type="submit">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;