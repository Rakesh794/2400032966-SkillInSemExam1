import React, { useState } from "react";

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("❌ Invalid email format");
    } else if (password.length < 6) {
      setError("❌ Password must be at least 6 characters");
    } else {
      setError("");
      alert("✅ Form submitted successfully!");
    }
  };

  const isFormValid = validateEmail(email) && password.length >= 6;

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h2>Form Validation</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "inline-block",
          textAlign: "left",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px",
        }}
      >
        <div style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>
          <label style={{ width: "100px", fontWeight: "bold" }}>Email:</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px", width: "200px" }}
          />
        </div>

        <div style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>
          <label style={{ width: "100px", fontWeight: "bold" }}>Password:</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "8px", width: "200px" }}
          />
        </div>

        {error && <p style={{ color: "red", marginLeft: "100px" }}>{error}</p>}

        <div style={{ textAlign: "center" }}>
          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              padding: "8px 16px",
              marginTop: "10px",
              backgroundColor: isFormValid ? "#007bff" : "gray",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormValidation;
