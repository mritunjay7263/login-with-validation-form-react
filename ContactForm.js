import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./contactForm.css";

export default function LoginAndContact() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [contacts, setContacts] = useState([]);
  const [mobileError, setMobileError] = useState('');
  const [mobileInputStyle, setMobileInputStyle] = useState({});
  const [emailError, setEmailError] = useState('');
  const [emailInputStyle, setEmailInputStyle] = useState({});
  const [passwordError, setPasswordError] = useState('');
  const [passwordInputStyle, setPasswordInputStyle] = useState({});
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    if (!emailRegex.test(loginData.email)) {
      setEmailError('Invalid email format!');
      setEmailInputStyle({ backgroundColor: '#FF9B37' });
      isValid = false;
    }

    if (loginData.password.length < 6) {
      setPasswordError('Password must be at least 6 characters!');
      setPasswordInputStyle({ backgroundColor: '#FF9B37' });
      isValid = false;
    }

    if (!isValid) return;

    // Dummy login accepted
    setIsLoggedIn(true);
  };


  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setEmailError('Invalid email format!');
        setEmailInputStyle({ backgroundColor: '#FF9B37' });
      } else {
        setEmailError('');
        setEmailInputStyle({ backgroundColor: '#0C6' });
      }
    }

    if (name === 'password') {
      if (value.length < 6) {
        setPasswordError('Password must be at least 6 characters!');
        setPasswordInputStyle({ backgroundColor: '#FF9B37' });
      } else {
        setPasswordError('');
        setPasswordInputStyle({ backgroundColor: '#0C6' });
      }
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'mobile') {
      const onlyDigits = value.replace(/\D/g, '');
      if (onlyDigits.length !== 10) {
        setMobileError('Required 10 digits, match requested format!');
        setMobileInputStyle({ backgroundColor: '#FF9B37' });
      } else {
        setMobileError('');
        setMobileInputStyle({ backgroundColor: '#0C6' });
      }
    }

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setEmailError('Invalid email format!');
        setEmailInputStyle({ backgroundColor: '#FF9B37' });
      } else {
        setEmailError('');
        setEmailInputStyle({ backgroundColor: '#0C6' });
      }
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setContacts([...contacts, formData]);
    setFormData({ name: "", email: "", mobile: "" });
  };


  return (
    <div className="container py-5">
      {!isLoggedIn ? (
        <div className="row justify-content-center">
          <div className="col-md-6 card1">
            <div className="p-5">
              <h3 className="text-center mb-4">Login</h3>
              <form onSubmit={handleLoginSubmit}>
                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    style={emailInputStyle}
                    required
                  />
                  {emailError && <small className="text-warning">{emailError}</small>}
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    style={passwordInputStyle}
                    required
                  />
                  {passwordError && <small className="text-warning">{passwordError}</small>}
                </div>

                <button type="submit" className="btn btn-primary w-100">Login</button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="card p-4 shadow">
          <h2>Contact Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                style={emailInputStyle}
              />
              {emailError && (
                <small className="text-warning">{emailError}</small>
              )}
            </div>


            <div className="mb-3">
              <label>Mobile</label>
              <input
                type="tel"
                name="mobile"
                className="form-control"
                value={formData.mobile}
                onChange={handleChange}
                style={mobileInputStyle}
              />
              {mobileError && (
                <small className="text-warning">{mobileError}</small>
              )}
            </div>


            <button type="submit" className="btn btn-success">Add Contact</button>
          </form>

          <h3 className="mt-4">Stored Contacts</h3>
          {contacts.length === 0 ? (
            <p>No contacts stored yet.</p>
          ) : (
            <table className="table table-bordered mt-2">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>E-mail</th>
                  <th>Mobile</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, index) => (
                  <tr key={index}>
                    <td>{contact.name}</td>
                    <td>{contact.email || "N/A"}</td>
                    <td>{contact.mobile || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>

  );

}
