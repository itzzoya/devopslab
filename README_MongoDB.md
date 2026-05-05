# Aadhar Card Generator with MongoDB

A React application with Node.js backend and MongoDB for generating Aadhar cards with form validation, pricing options, and CRUD operations.

## Setup Instructions

### 1. Install MongoDB
- Download and install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```

### 3. Frontend Setup
Open `index.html` in your browser

## API Endpoints

- `GET /api/applications` - Get all applications
- `POST /api/applications` - Create new application
- `PUT /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Delete application

## Database Schema

```javascript
{
  aadharNumber: String,
  fullName: String,
  dateOfBirth: String,
  gender: String,
  address: String,
  phoneNumber: String,
  email: String,
  coverType: String,
  totalAmount: Number,
  createdAt: Date
}
```

## Features

- **MongoDB Storage**: All data stored in MongoDB database
- **REST API**: Full CRUD operations via Express.js
- **Form Validation**: Complete validation for all fields
- **Pricing System**: Dynamic pricing based on cover type
- **Responsive Design**: Mobile-friendly interface