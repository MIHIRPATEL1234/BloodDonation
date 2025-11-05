import React, { useEffect, useState } from 'react';

function RecipientDashboard() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  // Use the correct localStorage key
  const recipient = JSON.parse(localStorage.getItem('recipient'));

  const fetchDonors = async () => {
    if (!recipient || !recipient.bloodGroup) return;
    try {
      setLoading(true);
      const res = await fetch(
        `http://localhost:5000/api/users/donors/${recipient.bloodGroup}`
      );
      const data = await res.json();
      setDonors(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch donors');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  if (!recipient) return <p>Please log in as a recipient.</p>;
  if (loading) return <p>Loading donors...</p>;
  const handleExit = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };
  return (
    <div style={{ margin: '40px' }}>
      <button 
        onClick={handleExit} 
        style={{ marginBottom: '20px', backgroundColor: 'gray', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Logout
      </button>
      <h2>🩸 Donors matching your blood group ({recipient.bloodGroup})</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', textAlign: 'center' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Blood Group</th>
            <th>Any Disease</th>
            <th>Any Medicine</th>
          </tr>
        </thead>
        <tbody>
          {donors.length === 0 ? (
            <tr>
              <td colSpan="5">No donors available for your blood group</td>
            </tr>
          ) : (
            donors.map((donor) => (
              <tr key={donor._id}>
                <td>{donor.name}</td>
                <td>{donor.email}</td>
                <td>{donor.bloodGroup}</td>
                <td>{donor.anyDisease || 'No'}</td>
                <td>{donor.anyMedicine || 'No'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecipientDashboard;