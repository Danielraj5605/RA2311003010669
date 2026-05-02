import { useState } from "react";
import { registerUser } from "../api/api";
import { logError } from "../utils/logUtils";
import { useRouter } from "next/router";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", name: "", mobileNo: "", githubUsername: "", rollNo: "", accessCode: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await registerUser(form);
      localStorage.setItem("access_token", result.access_token);
      localStorage.setItem("user_email", result.user.email);
      router.push("/dashboard");
    } catch (error) {
      logError("page", "Registration failed");
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="form-container">
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit}>
          {["email", "name", "mobileNo", "githubUsername", "rollNo", "accessCode"].map(field => (
            <input key={field} type={field === "email" ? "email" : "text"} name={field} placeholder={field === "mobileNo" ? "Mobile Number" : field.charAt(0).toUpperCase() + field.slice(1)} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required />
          ))}
          <button type="submit" disabled={loading} className="btn-primary">{loading ? "Registering..." : "Register"}</button>
        </form>
      </div>
    </div>
  );
}