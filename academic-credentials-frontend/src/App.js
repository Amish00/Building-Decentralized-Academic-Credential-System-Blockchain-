import React from 'react';
import './App.css';
import InstitutionPanel from './components/InstitutionPanel';
import StudentWallet from './components/StudentWallet.js';
import VerificationPortal from './components/VerificationPortal';

function App() {
  const [activeTab, setActiveTab] = React.useState('student');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Academic Credential Verification System</h1>
        <nav>
          <button 
            className={activeTab === 'student' ? 'active' : ''} 
            onClick={() => setActiveTab('student')}
          >
            Student Wallet
          </button>
          <button 
            className={activeTab === 'institution' ? 'active' : ''} 
            onClick={() => setActiveTab('institution')}
          >
            Institution Panel
          </button>
          <button 
            className={activeTab === 'verify' ? 'active' : ''} 
            onClick={() => setActiveTab('verify')}
          >
            Verify Credentials
          </button>
        </nav>
      </header>
      
      <main>
        {activeTab === 'student' && <StudentWallet />}
        {activeTab === 'institution' && <InstitutionPanel />}
        {activeTab === 'verify' && <VerificationPortal />}
      </main>
    </div>
  );
}

export default App;