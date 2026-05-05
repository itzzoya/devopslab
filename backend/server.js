const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aadhar_db';

mongoose.connect(MONGODB_URI)
.then(() => console.log('MongoDB connected to localhost:27017'))
.catch(err => {
  console.log('MongoDB connection error:', err);
  console.log('Make sure MongoDB is running on your system');
  process.exit(1);
});

// Aadhar Application Schema
const applicationSchema = new mongoose.Schema({
  aadharNumber: { type: String, required: true },
  fullName: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  gender: { type: String, required: true },
  address: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  coverType: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Application = mongoose.model('Application', applicationSchema);

// Routes

// Get all applications
app.get('/api/applications', async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new application
app.post('/api/applications', async (req, res) => {
  try {
    console.log('Received application data:', req.body);
    const application = new Application(req.body);
    const savedApplication = await application.save();
    console.log('Saved to MongoDB:', savedApplication);
    res.status(201).json(savedApplication);
  } catch (error) {
    console.error('Error saving application:', error);
    res.status(400).json({ error: error.message });
  }
});

// Update application
app.put('/api/applications/:id', async (req, res) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(updatedApplication);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete application
app.delete('/api/applications/:id', async (req, res) => {
  try {
    const deletedApplication = await Application.findByIdAndDelete(req.params.id);
    if (!deletedApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Debug route to check data
app.get('/api/debug', async (req, res) => {
  try {
    const count = await Application.countDocuments();
    const applications = await Application.find().limit(5);
    res.json({ 
      totalCount: count, 
      sampleData: applications,
      message: `Found ${count} applications in database`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});