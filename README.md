# Aadhar Card Generator

A React application for generating Aadhar cards with form validation, pricing options, and CRUD operations.

## Features

- **Form Validation**: Complete validation for all fields including Aadhar number using Verhoeff algorithm
- **Pricing System**: Different pricing for cover types (Only Card: ₹2000, Plastic: ₹3000, Lamination: ₹4000, PVC: ₹5000)
- **CRUD Operations**: Create, Read, Update, Delete applications
- **Aadhar Validation**: Real Aadhar number validation with proper formatting
- **Responsive Design**: Mobile-friendly interface
- **Local Storage**: Persistent data storage

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

1. Fill in all required fields in the form
2. Select a cover type to see pricing update
3. Valid Aadhar numbers will be displayed in bold red
4. Submit the form to create an application
5. View, edit, or delete applications in the list below

## Validation Rules

- **Aadhar Number**: Must be 12 digits and pass Verhoeff algorithm validation
- **Phone Number**: Must be exactly 10 digits
- **Email**: Must be valid email format
- **All fields**: Required and cannot be empty

## Technologies Used

- React 18
- CSS3 with responsive design
- Local Storage for data persistence
- Verhoeff algorithm for Aadhar validation