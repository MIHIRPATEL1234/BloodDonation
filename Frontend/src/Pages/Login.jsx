// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import './Auth.css';

// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('donor');

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const url =
//       role === 'donor'
//         ? 'http://localhost:5000/api/users/login'
//         : 'http://localhost:5000/api/recipients/login';

//     const response = await fetch(url, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await response.json();

//     if (data.user) {
//       localStorage.setItem('user', JSON.stringify(data.user));

//       if (role === 'donor') {
//         window.location.href = '/dashboard';
//       } else {
//         window.location.href = '/recipient-dashboard';
//       }
//     } else {
//       alert(data.message);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <h2>Login</h2>
//       <div style={{ marginBottom: '10px' }}>
//         <label>
//           <input
//             type="radio"
//             name="role"
//             value="donor"
//             checked={role === 'donor'}
//             onChange={() => setRole('donor')}
//           />{' '}
//           Donor
//         </label>
//         <label style={{ marginLeft: '20px' }}>
//           <input
//             type="radio"
//             name="role"
//             value="recipient"
//             checked={role === 'recipient'}
//             onChange={() => setRole('recipient')}
//           />{' '}
//           Recipient
//         </label>
//       </div>
//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Email"
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Login</button>
//       </form>
//       <div className="auth-footer">
//         <p>
//           Don't have an account? <Link to="/register">Register Here</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('donor');

  const handleLogin = async (e) => {
    e.preventDefault();

    // 🧑‍💼 Static Admin Login
    if (role === 'admin') {
      if (email === 'admin@gmail.com' && password === 'admin123') {
        alert('Admin Login Successful');
        localStorage.setItem(
          'user',
          JSON.stringify({ name: 'Admin', role: 'admin' })
        );
        window.location.href = '/admin-dashboard';
      } else {
        alert('Invalid Admin Credentials');
      }
      return;
    }

    // 👥 Donor or Recipient Login (from backend)
    const url =
      role === 'donor'
        ? 'http://localhost:5000/api/users/login'
        : 'http://localhost:5000/api/recipients/login';

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));

        if (role === 'donor') {
          window.location.href = '/dashboard';
        } else {
          window.location.href = '/recipient-dashboard';
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <div style={{ marginBottom: '10px' }}>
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

        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            name="role"
            value="admin"
            checked={role === 'admin'}
            onChange={() => setRole('admin')}
          />{' '}
          Admin
        </label>
      </div>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      {role !== 'admin' && (
        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Register Here</Link>
          </p>
        </div>
      )}
    </div>
  );
}

export default Login;
