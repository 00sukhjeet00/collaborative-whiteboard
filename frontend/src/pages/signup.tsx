import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/apiCall";
import { API_ENDPOINTS } from "../utils/endpoints";

export default function Signup() {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await API.post(API_ENDPOINTS.SIGNUP, form);
      navigate("/login");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="auth">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button>Signup</button>
      </form>
    </div>
  );
}
