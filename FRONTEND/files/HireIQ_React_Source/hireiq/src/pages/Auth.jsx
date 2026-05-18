import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useApp } from "../context/AppContext";
import { Spinner, ApiPill } from "../components/UI";

const API_BASE_URL = "http://localhost:4000/api/v1";

export default function Auth() {
  const [tab, setTab] = useState("login");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "ADMIN",
  });

  const { login } = useAuth();
  const { navigate, toast } = useApp();

  const set = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

  // =========================
  // LOGIN API
  // =========================

  const doLogin = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${API_BASE_URL}/auth/login`,
        {
          email: form.email,
          password: form.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = response.data;

      if (!data.success) {
        throw new Error(data.message);
      }

      // Save user + token
      login(data.data.user, data.data.token);

      // LocalStorage save
      localStorage.setItem("token", data.data.token);

      localStorage.setItem("user", JSON.stringify(data.data.user));

      toast("✅ Login successful");

      navigate("dashboard");
    } catch (error) {
      console.error(error);

      toast(error?.response?.data?.message || error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REGISTER API
  // =========================

  const doRegister = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${API_BASE_URL}/auth/register`,
        {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = response.data;

      if (!data.success) {
        throw new Error(data.message);
      }

      login(data.data.user, data.data.token);

      localStorage.setItem("token", data.data.token);

      localStorage.setItem("user", JSON.stringify(data.data.user));

      toast("✅ Registration successful");

      navigate("dashboard");
    } catch (error) {
      console.error(error);

      toast(
        error?.response?.data?.message ||
          error.message ||
          "Registration failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-card p-8 rounded-2xl">
        {/* TAB */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("login")}
            className={`btn ${tab === "login" ? "btn-primary" : ""}`}
          >
            Login
          </button>

          <button
            onClick={() => setTab("register")}
            className={`btn ${tab === "register" ? "btn-primary" : ""}`}
          >
            Register
          </button>
        </div>

        {/* LOGIN */}
        {tab === "login" && (
          <>
            <input
              type="email"
              placeholder="Enter Email"
              className="form-ctrl mb-4"
              value={form.email}
              onChange={set("email")}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="form-ctrl mb-6"
              value={form.password}
              onChange={set("password")}
            />

            <button
              onClick={doLogin}
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? <Spinner size={18} /> : "Login"}
            </button>

            {/* <ApiPill method="POST" path="/api/v1/auth/login" /> */}
          </>
        )}

        {/* REGISTER */}
        {tab === "register" && (
          <>
            <input
              type="text"
              placeholder="Enter Name"
              className="form-ctrl mb-4"
              value={form.name}
              onChange={set("name")}
            />

            <input
              type="email"
              placeholder="Enter Email"
              className="form-ctrl mb-4"
              value={form.email}
              onChange={set("email")}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="form-ctrl mb-4"
              value={form.password}
              onChange={set("password")}
            />

            <select
              className="form-ctrl mb-6"
              value={form.role}
              onChange={set("role")}
            >
              <option value="ADMIN">ADMIN</option>
              <option value="RECRUITER">RECRUITER</option>
              <option value="CANDIDATE">CANDIDATE</option>
            </select>

            <button
              onClick={doRegister}
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? <Spinner size={18} /> : "Register"}
            </button>

            {/* <ApiPill method="POST" path="/api/v1/auth/register" /> */}
          </>
        )}
      </div>
    </div>
  );
}
