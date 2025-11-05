import React, { useState } from "react";

function DonerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bloodGroup: "",
    role: "donor",
    anyDisease: "",
    anyMedicine: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents GET/default form submission
    if (formData.role === "donor") {
      const confirmDonation = window.confirm(
        "Do you agree to donate blood when needed?"
      );
      if (!confirmDonation) {
        alert("Registration cancelled — you must agree to donate blood.");
        return;
      }
    }
    try {
      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();
      alert(data.message);
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href =
          formData.role === "donor" ? "/dashboard" : "/RecipientDashboard";
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="bloodGroup"
        placeholder="Blood Group"
        value={formData.bloodGroup}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="anyDisease"
        placeholder="Any Disease?"
        value={formData.anyDisease}
        onChange={handleChange}
      />
      <input
        type="text"
        name="anyMedicine"
        placeholder="Any Medicine?"
        value={formData.anyMedicine}
        onChange={handleChange}
      />
      <button type="submit">Register</button>
    </form>
  );
}

export default DonerRegister;