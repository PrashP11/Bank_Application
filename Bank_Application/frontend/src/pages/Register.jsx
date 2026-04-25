import { useState } from "react";
import API from "../services/api";

export default function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        ...user,
        role: "CUSTOMER"
      });

      alert("Registered successfully");
      window.location.href = "/";

    } catch (err) {
      alert("Error registering");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Name"
             onChange={(e) => setUser({...user, name: e.target.value})} />

      <input placeholder="Email"
             onChange={(e) => setUser({...user, email: e.target.value})} />

      <input placeholder="Password" type="password"
             onChange={(e) => setUser({...user, password: e.target.value})} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}