import React, { useState } from 'react';
import axios from 'axios';

const InstitutionPanel = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    credentialType: 'Bachelor',
    institutionName: '',
    courseName: '',
    grade: '',
    additionalInfo: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:8080/api/credentials/issue', formData);
      setResult({
        type: 'success',
        message: response.data.message,
        credentialId: response.data.credentialId,
        credentialHash: response.data.credentialHash
      });
      setFormData({
        studentId: '',
        credentialType: 'Bachelor',
        institutionName: '',
        courseName: '',
        grade: '',
        additionalInfo: ''
      });
    } catch (error) {
      setResult({
        type: 'error',
        message: error.response?.data || 'Error issuing credential'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Issue Academic Credential</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student ID:</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Credential Type:</label>
          <select
            name="credentialType"
            value={formData.credentialType}
            onChange={handleChange}
            required
          >
            <option value="Bachelor">Bachelor's Degree</option>
            <option value="Master">Master's Degree</option>
            <option value="PhD">PhD</option>
            <option value="Certificate">Certificate</option>
            <option value="Diploma">Diploma</option>
          </select>
        </div>

        <div className="form-group">
          <label>Institution Name:</label>
          <input
            type="text"
            name="institutionName"
            value={formData.institutionName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Course/Program Name:</label>
          <input
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Grade/GPA:</label>
          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Additional Information:</label>
          <textarea
            name="additionalInfo"
            value={formData.additionalInfo}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Issuing...' : 'Issue Credential'}
        </button>
      </form>

      {result && (
        <div className={`verification-result ${result.type === 'success' ? 'valid' : 'invalid'}`}>
          <h3>{result.type === 'success' ? 'Success' : 'Error'}</h3>
          <p>{result.message}</p>
          {result.credentialId && (
            <p><strong>Credential ID:</strong> {result.credentialId}</p>
          )}
          {result.credentialHash && (
            <p><strong>Credential Hash:</strong> {result.credentialHash}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default InstitutionPanel;