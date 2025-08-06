import React, { useState } from 'react';
import './TripDocuments.css';

const TripDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (file) {
      const newDoc = {
        id: Date.now(),
        name: file.name,
        uploadedAt: new Date().toLocaleString(),
      };
      setDocuments([...documents, newDoc]);
      setFile(null);
    }
  };

  const handleDelete = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  return (
    <div className="travel-documents">
      <h2>📄 Документы путешествий</h2>

      <div className="upload-section">
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload}>Загрузить</button>
      </div>

      <ul className="documents-list">
        {documents.map(doc => (
          <li key={doc.id}>
            <span>{doc.name}</span>
            <span>{doc.uploadedAt}</span>
            <button onClick={() => handleDelete(doc.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TripDocuments;
