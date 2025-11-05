import React, { useState } from "react";

function RecipientRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bloodGroup: "",
    unitsRequired: "",
    hospital: "",
    message: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent the default GET reload
    try {
      const res = await fetch("http://localhost:5000/api/recipients/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // send all data in POST body
      });
      const data = await res.json();
      alert(data.message);

      if (data.recipient) {
        localStorage.setItem("recipient", JSON.stringify(data.recipient));
        window.location.href = "/recipient-dashboard"; // redirect after successful POST
      }
    } catch (err) {
      console.error(err);
      alert("Failed to register recipient");
    }
  };

  return (
    <div style={{ margin: "40px auto", width: "400px" }}>
      <h2>Recipient Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
        />
        <br />
        <select
          name="bloodGroup"
          value={formData.bloodGroup}
          onChange={handleChange}
          required
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
        <br />
        <input
          type="number"
          name="unitsRequired"
          placeholder="Units Required"
          value={formData.unitsRequired}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="hospital"
          placeholder="Hospital Name"
          value={formData.hospital}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="message"
          placeholder="Message (Optional)"
          value={formData.message}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RecipientRegister;