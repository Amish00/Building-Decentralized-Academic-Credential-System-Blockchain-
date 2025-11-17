import React, { useState } from 'react';
import axios from 'axios';

const VerificationPortal = () => {
  const [credentialId, setCredentialId] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verifyCredential = async (e) => {
    e.preventDefault();
    if (!credentialId) return;

    setLoading(true);
    setVerificationResult(null);

    try {
      const response = await axios.get(`http://localhost:8080/api/credentials/verify/${credentialId}`);
      setVerificationResult({
        valid: true,
        data: response.data
      });
    } catch (error) {
      setVerificationResult({
        valid: false,
        error: 'Credential not found or invalid'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Verify Academic Credential</h2>
      
      <form onSubmit={verifyCredential} style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label>Enter Credential ID to Verify:</label>
          <input
            type="text"
            value={credentialId}
            onChange={(e) => setCredentialId(e.target.value)}
            placeholder="Enter the credential hash/ID"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Verifying...' : 'Verify Credential'}
        </button>
      </form>

      {loading && <div className="loading">Verifying credential...</div>}

      {verificationResult && (
        <div className={`verification-result ${verificationResult.valid ? 'valid' : 'invalid'}`}>
          <h3>Verification Result</h3>
          {verificationResult.valid ? (
            <div>
              <p>✓ This credential is valid and verified on the blockchain</p>
              <div style={{ textAlign: 'left', marginTop: '1rem' }}>
                <p><strong>Credential Type:</strong> {verificationResult.data.credentialType}</p>
                <p><strong>Institution:</strong> {verificationResult.data.institutionName}</p>
                <p><strong>Course:</strong> {verificationResult.data.courseName}</p>
                <p><strong>Student ID:</strong> {verificationResult.data.studentId}</p>
                <p><strong>Grade:</strong> {verificationResult.data.grade || 'N/A'}</p>
                <p><strong>Credential ID:</strong> {verificationResult.data.credentialId}</p>
              </div>
            </div>
          ) : (
            <p>✗ {verificationResult.error}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default VerificationPortal;