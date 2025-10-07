import React, { useEffect, useState } from 'react';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import API from './api';
import './App.css';

export default function App() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    API.get('/applications').then(res => setApplications(res.data));
  }, []);

  const handleAdd = (newApp) => {
    setApplications([...applications, newApp]);
  };

  return (
    <div className="App">
      <h1>💼 Job Application Tracker</h1>
      <ApplicationForm onAdd={handleAdd} />
      <ApplicationList applications={applications} setApplications={setApplications} />
    </div>
  );
}
