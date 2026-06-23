const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017/greenzone';

async function testConnection() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    console.log('🔌 Testing MongoDB connection...');
    await client.connect();
    console.log('✅ Successfully connected to MongoDB!');
    
    const db = client.db('greenzone');
    console.log('📊 Database: greenzone');
    
    // Test if we can access the database
    const collections = await db.listCollections().toArray();
    console.log('📁 Collections found:', collections.map(c => c.name));
    
    // Test reading data
    const reportsCount = await db.collection('reports').countDocuments();
    const usersCount = await db.collection('users').countDocuments();
    
    console.log('📊 Data counts:');
    console.log(`   - reports: ${reportsCount} documents`);
    console.log(`   - users: ${usersCount} documents`);
    
    console.log('\n🎉 MongoDB connection test successful!');
    console.log('✅ Your app should now work without errors.');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n💡 Make sure MongoDB is running:');
    console.log('   1. Open Command Prompt as Administrator');
    console.log('   2. Run: net start MongoDB');
    console.log('   3. Try this test again');
  } finally {
    await client.close();
  }
}

testConnection(); 