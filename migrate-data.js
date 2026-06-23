const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017/greenzone';
const MONGODB_DB = 'greenzone';

async function migrateData() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    console.log('🚀 Starting GreenZone data migration...');
    await client.connect();
    console.log('✅ Connected to MongoDB!');
    
    const db = client.db(MONGODB_DB);
    
    // Reports data (12 records)
    const reports = [
      {
        "id": "1750829035141",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1750829035139-OIP (2).webp",
        "status": "Resolved",
        "createdAt": "2025-06-25T05:23:55.141Z",
        "userEmail": "mounikapriya042@gmail.com",
        "proofImage": "/uploads/1750837447600-stock-photo-two-yellow-dustbin-with-dirty-wall-461642629.jpg",
        "userName": "Mounika Priya"
      },
      {
        "id": "1750830408888",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1750830408887-OIP.jpeg",
        "status": "Resolved",
        "createdAt": "2025-06-25T05:46:48.888Z",
        "userEmail": "john.doe@email.com",
        "userName": "John Doe",
        "deletedBy": ["john.doe@email.com"]
      },
      {
        "id": "1750830518475",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1750830518474-OIP.webp",
        "status": "Resolved",
        "createdAt": "2025-06-25T05:48:38.475Z",
        "userEmail": "john.doe@email.com",
        "userName": "John Doe"
      },
      {
        "id": "1750831021860",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1750831021859-OIP (3).webp",
        "status": "Resolved",
        "createdAt": "2025-06-25T05:57:01.860Z",
        "userEmail": "john.doe@email.com",
        "userName": "John Doe"
      },
      {
        "id": "1750833397926",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "wastage",
        "category": "General Waste",
        "image": "/uploads/1750833397923-OIP (4).webp",
        "status": "Resolved",
        "createdAt": "2025-06-25T06:36:37.926Z",
        "userEmail": "devi3239@gmail.com",
        "resolutionNote": "Thankk you for reporting!!",
        "proofImage": "/uploads/1750834681340-R.jpeg",
        "userName": "Devi"
      },
      {
        "id": "1750837447604",
        "location": null,
        "description": "",
        "category": null,
        "image": "/uploads/1750837447600-stock-photo-two-yellow-dustbin-with-dirty-wall-461642629.jpg",
        "status": "Resolved",
        "createdAt": "2025-06-25T07:44:07.604Z",
        "userEmail": "etlasneha1096@gmail.com",
        "userName": "Sneha Etla"
      },
      {
        "id": "1750837806405",
        "location": "Visweswara Nagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530044, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1750837806402-OIP (5).webp",
        "status": "Resolved",
        "createdAt": "2025-06-25T07:50:06.405Z",
        "userEmail": "venkat16@gmail.com",
        "userName": "Venkat"
      },
      {
        "id": "1751441642447",
        "location": "Vignan, Kurmannapalem Road Flyover, Duvvada, Etapalem, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530046, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1751441642444-OIP.webp",
        "status": "Pending",
        "createdAt": "2025-07-02T07:34:02.447Z",
        "userEmail": "%7B%22id%22%3A%221750604136053%22%2C%22email%22%3A%22mounikapriya042%40gmail.com%22%2C%22role%22%3A%22user%22%7D",
        "userName": null
      },
      {
        "id": "1751442553262",
        "location": "Vignan, Kurmannapalem Road Flyover, Duvvada, Etapalem, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530046, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1751442553258-OIP (6).webp",
        "status": "Pending",
        "createdAt": "2025-07-02T07:49:13.262Z",
        "userEmail": "%7B%22id%22%3A%221751442413767%22%2C%22email%22%3A%22sailushagiduthuri%40gmail.com%22%2C%22role%22%3A%22user%22%7D",
        "userName": null
      },
      {
        "id": "1751444033673",
        "location": "Vignan, Kurmannapalem Road Flyover, Duvvada, Etapalem, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530046, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1751444033669-OIP (6).webp",
        "status": "Pending",
        "createdAt": "2025-07-02T08:13:53.673Z",
        "userEmail": "sailushagiduthuri@gmail.com",
        "userName": "Sailusha"
      },
      {
        "id": "1751530511308",
        "location": "Vignan, Kurmannapalem Road Flyover, Duvvada, Etapalem, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530046, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1751530511305-OIP.jpeg",
        "status": "Resolved",
        "createdAt": "2025-07-03T08:15:11.308Z",
        "userEmail": "john.doe@email.com",
        "userName": "John Doe"
      },
      {
        "id": "1751531802912",
        "location": "Vignan, Kurmannapalem Road Flyover, Duvvada, Etapalem, Gajuwaka, Visakhapatnam, Andhra Pradesh, 530046, India",
        "description": "",
        "category": "General Waste",
        "image": "/uploads/1751531802909-OIP.jpeg",
        "status": "Resolved",
        "createdAt": "2025-07-03T08:36:42.912Z",
        "userEmail": "neerajamajji@gmail.com",
        "userName": "Neeraja"
      }
    ];

    // Users data (8 records)
    const users = [
      {
        "id": "1750399012372",
        "email": "john.doe@email.com",
        "name": "John Doe",
        "password": "john0987@",
        "role": "user"
      },
      {
        "id": "1750399234685",
        "email": "etlasneha1096@gmail.com",
        "name": "Sneha Etla",
        "password": "Sneha123",
        "role": "admin"
      },
      {
        "id": "1750604136053",
        "email": "mounikapriya042@gmail.com",
        "name": "Mounika Priya",
        "password": "mouni123@",
        "role": "user"
      },
      {
        "id": "1750831900214",
        "email": "venkat16@gmail.com",
        "name": "Venkat",
        "password": "venkat16@",
        "role": "user"
      },
      {
        "id": "1750833331217",
        "email": "devi3239@gmail.com",
        "name": "Devi",
        "password": "devi16@",
        "role": "user"
      },
      {
        "id": "1750849907951",
        "email": "haripriya@gmail.com",
        "name": "Haripriya",
        "password": "hari7598",
        "role": "admin"
      },
      {
        "id": "1751442413767",
        "email": "sailushagiduthuri@gmail.com",
        "name": "Sailusha",
        "password": "sailusha123@",
        "role": "user"
      },
      {
        "id": "1751531773409",
        "email": "neerajamajji@gmail.com",
        "name": "Neeraja",
        "password": "majji",
        "role": "user"
      }
    ];

    console.log('📦 Migrating data...');

    // Clear existing collections
    await db.collection('reports').drop().catch(() => console.log('No existing reports collection'));
    await db.collection('users').drop().catch(() => console.log('No existing users collection'));
    await db.collection('notifications').drop().catch(() => console.log('No existing notifications collection'));
    await db.collection('proofRequests').drop().catch(() => console.log('No existing proofRequests collection'));

    // Insert reports
    await db.collection('reports').insertMany(reports);
    console.log(`✅ Migrated ${reports.length} reports`);

    // Insert users
    await db.collection('users').insertMany(users);
    console.log(`✅ Migrated ${users.length} users`);

    // Insert sample notifications
    await db.collection('notifications').insertOne({
      "id": "1",
      "title": "Welcome to GreenZone",
      "message": "Thank you for joining our community!",
      "type": "info",
      "createdAt": "2025-06-25T00:00:00.000Z"
    });
    console.log('✅ Migrated 1 notification');

    // Insert sample proof requests
    await db.collection('proofRequests').insertOne({
      "id": "1",
      "reportId": "1750829035141",
      "status": "completed",
      "createdAt": "2025-06-25T00:00:00.000Z"
    });
    console.log('✅ Migrated 1 proof request');

    console.log('\n🎉 Migration completed successfully!');
    console.log('\n📊 Your data is now in MongoDB:');
    console.log('   - reports: ' + await db.collection('reports').countDocuments() + ' documents');
    console.log('   - users: ' + await db.collection('users').countDocuments() + ' documents');
    console.log('   - notifications: ' + await db.collection('notifications').countDocuments() + ' documents');
    console.log('   - proofRequests: ' + await db.collection('proofRequests').countDocuments() + ' documents');

    console.log('\n🔍 Next steps:');
    console.log('   1. Open MongoDB Compass');
    console.log('   2. Connect to: mongodb://localhost:27017');
    console.log('   3. Navigate to the "greenzone" database');
    console.log('   4. You\'ll see all your data in the collections!');

  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.log('\n💡 Make sure MongoDB is running:');
    console.log('   1. Open Command Prompt as Administrator');
    console.log('   2. Run: net start MongoDB');
    console.log('   3. Try this script again');
  } finally {
    await client.close();
  }
}

migrateData(); 