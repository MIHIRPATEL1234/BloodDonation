import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [donors, setDonors] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Fetch both donors and recipients
  const fetchData = async () => {
    try {
      setLoading(true);
      const [donorRes, recipientRes] = await Promise.all([
        fetch("http://localhost:5000/api/users/admin/donors"),
        fetch("http://localhost:5000/api/users/admin/recipients"),
      ]);

      if (!donorRes.ok || !recipientRes.ok) throw new Error("Failed to fetch data");

      const donorsData = await donorRes.json();
      const recipientsData = await recipientRes.json();

      setDonors(donorsData);
      setRecipients(recipientsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update user
  const handleUpdate = async (id, role) => {
    const newName = prompt("Enter new name:");
    if (!newName) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/admin/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });

      if (!res.ok) throw new Error("Update failed");

      const data = await res.json();
      alert("Updated: " + data.name);

      fetchData(); // Refresh both lists
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete user
  const handleDelete = async (id, role) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/admin/delete/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      alert("Deleted successfully");
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading data...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  // Reusable table component
  const renderTable = (users, role) => (
    <table border="1" cellPadding="8" style={{ marginBottom: "30px", width: "100%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Blood Group</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="4">No {role}s found</td>
          </tr>
        ) : (
          users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.bloodGroup}</td>
              <td>
                <button onClick={() => handleUpdate(user._id, role)}>Update</button>{" "}
                <button
                  onClick={() => handleDelete(user._id, role)}
                  style={{
                    marginLeft: "10px",
                    backgroundColor: "red",
                    color: "white",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );

  return (
    <div style={{ margin: "40px", position: "relative" }}>
      <h2>Admin Dashboard</h2>
      <h3>Donors</h3>
      {renderTable(donors, "donor")}
      <h3>Recipients</h3>
      {renderTable(recipients, "recipient")}
    </div>
  );
}
export default AdminDashboard;