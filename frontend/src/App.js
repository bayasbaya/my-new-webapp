import React from 'react';

function App() {
  const cameraUrls = [
    "http://127.0.0.1:5000/video_feed", // Camera 1
    "http://127.0.0.1:5000/video_feed", // Camera 2
    "http://127.0.0.1:5000/video_feed", // Camera 3
    "http://127.0.0.1:5000/video_feed", // Camera 4
  ];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
        IP Camera Dashboard
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {cameraUrls.map((url, index) => (
          <div key={index} style={{
            border: '2px solid #071434ff',
            borderRadius: '8px',
            padding: '0.5rem',
            backgroundColor: '#f9f9f9'
          }}>
            <h3 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
              Camera {index + 1}
            </h3>
            <img 
              src={url} 
              alt={`Camera ${index + 1}`} 
              style={{ width: '100%', borderRadius: '4px' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
