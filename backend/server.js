// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Application = require('./models/Application');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log(err));

// API Routes
app.get('/api/applications', async (req, res) => {
  const apps = await Application.find();
  res.json(apps);
});

app.post('/api/applications', async (req, res) => {
  const newApp = new Application(req.body);
  await newApp.save();
  res.json(newApp);
});

app.put('/api/applications/:id', async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/applications/:id', async (req, res) => {
  await Application.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// Start Server
app.listen(process.env.PORT, () => console.log(`🚀 Server running on port ${process.env.PORT}`));
