import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [formData, setFormData] = useState({
    aadharNumber: '',
    fullName: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    phoneNumber: '',
    email: '',
    coverType: 'none'
  });

  const [errors, setErrors] = useState({});
  const [totalAmount, setTotalAmount] = useState(2000);
  const [applications, setApplications] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const coverPrices = {
    none: 2000,
    plastic: 3000,
    lamination: 4000,
    pvc: 5000
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/applications');
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const validateAadharNumber = (aadhar) => {
    const aadharRegex = /^\d{12}$/;
    if (!aadharRegex.test(aadhar)) {
      return false;
    }
    
    // Verhoeff algorithm for Aadhar validation
    const d = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
      [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
      [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
      [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
      [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
      [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
      [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
      [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
      [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
    ];

    const p = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
      [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
      [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
      [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
      [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
      [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
      [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
    ];

    let c = 0;
    const myArray = aadhar.split('').reverse();
    
    for (let i = 0; i < myArray.length; i++) {
      c = d[c][p[((i + 1) % 8)][parseInt(myArray[i])]];
    }
    
    return c === 0;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.aadharNumber) {
      newErrors.aadharNumber = 'Aadhar number is required';
    } else if (!validateAadharNumber(formData.aadharNumber)) {
      newErrors.aadharNumber = 'Invalid Aadhar number';
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'coverType') {
      setTotalAmount(coverPrices[value]);
    }

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      const applicationData = {
        ...formData,
        totalAmount
      };

      try {
        if (editingId) {
          await fetch(`http://localhost:3001/api/applications/${editingId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(applicationData)
          });
          setEditingId(null);
        } else {
          await fetch('http://localhost:3001/api/applications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(applicationData)
          });
        }

        setFormData({
          aadharNumber: '',
          fullName: '',
          dateOfBirth: '',
          gender: '',
          address: '',
          phoneNumber: '',
          email: '',
          coverType: 'none'
        });
        setTotalAmount(2000);
        fetchApplications();
        alert('Application submitted successfully!');
      } catch (error) {
        console.error('Error submitting application:', error);
        alert('Error submitting application');
      }
    }
  };

  const handleEdit = (application) => {
    setFormData(application);
    setTotalAmount(application.totalAmount);
    setEditingId(application._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await fetch(`http://localhost:3001/api/applications/${id}`, {
          method: 'DELETE'
        });
        fetchApplications();
      } catch (error) {
        console.error('Error deleting application:', error);
      }
    }
  };

  const formatAadharNumber = (aadhar) => {
    return aadhar.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Aadhar Card Generator</h1>
        
        <form onSubmit={handleSubmit} className="aadhar-form">
          <div className="form-group">
            <label>Aadhar Number:</label>
            <input
              type="text"
              name="aadharNumber"
              value={formData.aadharNumber}
              onChange={handleInputChange}
              maxLength="12"
              placeholder="Enter 12-digit Aadhar number"
            />
            {errors.aadharNumber && <span className="error">{errors.aadharNumber}</span>}
          </div>

          <div className="form-group">
            <label>Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter full name"
            />
            {errors.fullName && <span className="error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label>Date of Birth:</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
            />
            {errors.dateOfBirth && <span className="error">{errors.dateOfBirth}</span>}
          </div>

          <div className="form-group">
            <label>Gender:</label>
            <select name="gender" value={formData.gender} onChange={handleInputChange}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <span className="error">{errors.gender}</span>}
          </div>

          <div className="form-group">
            <label>Address:</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter complete address"
              rows="3"
            />
            {errors.address && <span className="error">{errors.address}</span>}
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              maxLength="10"
              placeholder="Enter 10-digit phone number"
            />
            {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Cover Type:</label>
            <select name="coverType" value={formData.coverType} onChange={handleInputChange}>
              <option value="none">Only Aadhar Card (₹2000)</option>
              <option value="plastic">Plastic Cover (₹3000)</option>
              <option value="lamination">Lamination Cover (₹4000)</option>
              <option value="pvc">PVC Card (₹5000)</option>
            </select>
          </div>

          <div className="total-amount">
            <h3>Total Amount: ₹{totalAmount}</h3>
            {formData.aadharNumber && validateAadharNumber(formData.aadharNumber) && (
              <div className="aadhar-display">
                Aadhar Number: <span className="aadhar-number">{formatAadharNumber(formData.aadharNumber)}</span>
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn">
            {editingId ? 'Update Application' : 'Submit Application'}
          </button>
          {editingId && (
            <button type="button" onClick={() => {
              setEditingId(null);
              setFormData({
                aadharNumber: '',
                fullName: '',
                dateOfBirth: '',
                gender: '',
                address: '',
                phoneNumber: '',
                email: '',
                coverType: 'none'
              });
              setTotalAmount(2000);
            }} className="cancel-btn">
              Cancel Edit
            </button>
          )}
        </form>

        <div className="applications-list">
          <h2>Applications ({applications.length})</h2>
          {applications.length === 0 ? (
            <p>No applications submitted yet.</p>
          ) : (
            <div className="applications-grid">
              {applications.map(app => (
                <div key={app._id} className="application-card">
                  <h3>{app.fullName}</h3>
                  <p><strong>Aadhar:</strong> <span className="aadhar-number">{formatAadharNumber(app.aadharNumber)}</span></p>
                  <p><strong>Phone:</strong> {app.phoneNumber}</p>
                  <p><strong>Email:</strong> {app.email}</p>
                  <p><strong>Cover:</strong> {app.coverType.charAt(0).toUpperCase() + app.coverType.slice(1)}</p>
                  <p><strong>Amount:</strong> ₹{app.totalAmount}</p>
                  <p><strong>Applied:</strong> {new Date(app.createdAt).toLocaleString()}</p>
                  <div className="card-actions">
                    <button onClick={() => handleEdit(app)} className="edit-btn">Edit</button>
                    <button onClick={() => handleDelete(app._id)} className="delete-btn">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;