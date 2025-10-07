import React from 'react';
import API from '../api';

export default function ApplicationList({ applications, setApplications }) {

  const updateStatus = async (id, status) => {
    const res = await API.put(`/applications/${id}`, { status });
    setApplications(applications.map(app => app._id === id ? res.data : app));
  };

  const deleteApp = async (id) => {
    await API.delete(`/applications/${id}`);
    setApplications(applications.filter(app => app._id !== id));
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Company</th>
          <th>Role</th>
          <th>Status</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {applications.map(app => (
          <tr key={app._id}>
            <td>{app.company}</td>
            <td>{app.role}</td>
            <td>
              <select value={app.status} onChange={(e) => updateStatus(app._id, e.target.value)}>
                <option>Applied</option>
                <option>Interviewing</option>
                <option>Rejected</option>
                <option>Hired</option>
              </select>
            </td>
            <td>{new Date(app.dateApplied).toLocaleDateString()}</td>
            <td>
              <button onClick={() => deleteApp(app._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
