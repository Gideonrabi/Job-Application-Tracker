import React, { useState } from 'react';
import API from '../api';

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState({ company: '', role: '', notes: '' });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post('/applications', form);
    onAdd(res.data);
    setForm({ company: '', role: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="company" placeholder="Company" value={form.company} onChange={handleChange} required />
      <input name="role" placeholder="Role" value={form.role} onChange={handleChange} required />
      <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange}></textarea>
      <button type="submit">Add Application</button>
    </form>
  );
}
