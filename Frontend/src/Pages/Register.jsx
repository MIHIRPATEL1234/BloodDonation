import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';
import RecipientRegister from './RecipientRegister';
import DonerRegister from './DonerRegister';
function Register() {
  const [role, setRole] = useState('donor');
  return (
    <div className="auth-container">
      <h2>Register User</h2>
      <div style={{ margin: '10px 0' }}>
        <label>
          <input
            type="radio"
            name="role"
            value="donor"
            checked={role === 'donor'}
            onChange={() => setRole('donor')}
          />{' '}
          Donor
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            name="role"
            value="recipient"
            checked={role === 'recipient'}
            onChange={() => setRole('recipient')}
          />{' '}
          Recipient
        </label>
      </div>
      {role === 'donor' ? <DonerRegister /> : <RecipientRegister />}
      <div className="auth-footer">
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
export default Register;