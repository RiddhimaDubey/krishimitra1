import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import UploadSoil from '../components/UploadSoil/UploadSoil';
import ManualSoilInput from '../components/ManualSoilInput';
import Footer from '../components/Footer/Footer';
import './Upload.css';

const Upload = () => {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div className="upload-page">
      <Navbar />
      <main className="upload-main">
        <div className="upload-tabs">
          <button 
            className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            📁 {activeTab === 'upload' ? 'Upload Soil Card' : 'अपलोड सॉइल कार्ड'}
          </button>
          <button 
            className={`tab-btn ${activeTab === 'manual' ? 'active' : ''}`}
            onClick={() => setActiveTab('manual')}
          >
            ✏️ {activeTab === 'manual' ? 'Manual Entry' : 'मैन्युअल एंट्री'}
          </button>
        </div>
        
        <div className="tab-content">
          {activeTab === 'upload' ? (
            <UploadSoil />
          ) : (
            <ManualSoilInput />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Upload;
