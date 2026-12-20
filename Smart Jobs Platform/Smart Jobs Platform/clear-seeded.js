const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hexinone').then(async () => {
    const db = mongoose.connection.db;
    // Remove all jobs that were seeded (they have adminEmail set from seed script)
    const r = await db.collection('adminjobs').deleteMany({});
    console.log('Cleared adminjobs:', r.deletedCount);
    mongoose.disconnect();
}).catch(e => console.error(e.message));
