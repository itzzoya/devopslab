// Run this script to check MongoDB data
// Usage: node check_data.js

const { MongoClient } = require('mongodb');

async function checkData() {
  const client = new MongoClient('mongodb://localhost:27017');
  
  try {
    await client.connect();
    const db = client.db('aadhar_db');
    const collection = db.collection('applications');
    
    const count = await collection.countDocuments();
    console.log(`Total applications: ${count}`);
    
    const applications = await collection.find({}).toArray();
    console.log('Applications:', applications);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

checkData();