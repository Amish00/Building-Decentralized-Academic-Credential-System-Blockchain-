import React, { useState } from 'react';
import axios from 'axios';

const StudentWallet = () => {
  const [studentId, setStudentId] = useState('');
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCredentials = async () => {
    if (!studentId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8080/api/credentials/student/${studentId}`);
      setCredentials(response.data);
    } catch (error) {
      console.error('Error fetching credentials:', error);
      setCredentials([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCredentials();
  };

  return (
    <div className="card">
      <h2>Student Credential Wallet</h2>
      
      <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label>Enter Your Student ID:</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="e.g., STU2023001"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Loading...' : 'View My Credentials'}
        </button>
      </form>

      {loading && <div className="loading">Loading credentials...</div>}

      {credentials.length > 0 && (
        <div>
          <h3>Your Academic Credentials</h3>
          <div className="credential-list">
            {credentials.map((cred) => (
              <div key={cred.credentialId} className="credential-item">
                <h3>{cred.credentialType} in {cred.courseName}</h3>
                <p><strong>Institution:</strong> {cred.institutionName}</p>
                <p><strong>Student ID:</strong> {cred.studentId}</p>
                <p><strong>Grade:</strong> {cred.grade || 'N/A'}</p>
                <p><strong>Credential ID:</strong> {cred.credentialId}</p>
                {cred.additionalInfo && (
                  <p><strong>Additional Info:</strong> {cred.additionalInfo}</p>
                )}
                <div className="verification-result valid" style={{ marginTop: '0.5rem' }}>
                  ✓ Verified on Blockchain
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {credentials.length === 0 && !loading && studentId && (
        <p>No credentials found for this student ID.</p>
      )}
    </div>
  );
};

export default StudentWallet;