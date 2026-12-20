const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/hexinone').then(async () => {
    const db = mongoose.connection.db;
    // Remove invalid aadhaarNumber from all users where it contains X (masked)
    const result = await db.collection('users').updateMany(
        { aadhaarNumber: { $regex: 'X' } },
        { $unset: { aadhaarNumber: '' } }
    );
    console.log('Fixed users:', result.modifiedCount);
    mongoose.disconnect();
}).catch(e => console.error(e.message));
