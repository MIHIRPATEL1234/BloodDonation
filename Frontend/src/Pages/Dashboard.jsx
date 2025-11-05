import React, { useEffect, useState } from 'react';
import './Dashboard.css'
function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ anyDisease: '', anyMedicine: '' });

  const loggedInUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!loggedInUser) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${loggedInUser._id}`);
        const data = await res.json();
        setUserData(data);
        setEditForm({ anyDisease: data.anyDisease || '', anyMedicine: data.anyMedicine || '' });
      } catch (err) {
        console.error('Failed to fetch user:', err);
      }
    };

    fetchUser();
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/update/${userData._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      const data = await res.json();
      setUserData(data);
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to update profile.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your account?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/delete/${userData._id}`, { method: 'DELETE' });
      const data = await res.json();
      alert(data.message);
      localStorage.removeItem('user');
      window.location.href = '/login';
    } catch (err) {
      console.error(err);
      alert('Failed to delete account.');
    }
  };

  const handleExit = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  if (!userData) return <p>Loading your profile...</p>;

  return (
    <div style={{ margin: '40px' }}>
      <h2 style={{ marginBottom: '20px' }}>Your Profile</h2>
      <button 
        onClick={handleExit} 
        style={{ marginBottom: '20px', backgroundColor: 'gray', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Logout
      </button>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Email</th>
            <th>Any Disease</th>
            <th>Any Medicine</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{userData.name}</td>
            <td>{userData.bloodGroup}</td>
            <td>{userData.email}</td>
            <td>
              {editing ? (
                <input
                  style={{ width: '100%' }}
                  value={editForm.anyDisease}
                  onChange={(e) => setEditForm({ ...editForm, anyDisease: e.target.value })}
                />
              ) : (
                userData.anyDisease || 'No'
              )}
            </td>
            <td>
              {editing ? (
                <input
                  style={{ width: '100%' }}
                  value={editForm.anyMedicine}
                  onChange={(e) => setEditForm({ ...editForm, anyMedicine: e.target.value })}
                />
              ) : (
                userData.anyMedicine || 'No'
              )}
            </td>
            <td>
              {editing ? (
                <>
                  <button onClick={handleSave} style={{ marginRight: '8px' }}>Save</button>
                  <button onClick={() => setEditing(false)}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => setEditing(true)} style={{ marginRight: '8px' }}>Edit</button>
                  <button onClick={handleDelete} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
                </>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
