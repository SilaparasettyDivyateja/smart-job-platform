/**
 * seeds.js — Run once to create default admin accounts for each company
 * Usage: node seeds.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hexinone';

const adminSchema = new mongoose.Schema({
    role:        { type: String, default: 'admin' },
    companyName: String,
    fullName:    String,
    email:       { type: String, unique: true, lowercase: true },
    password:    String,
    industry:    String,
    createdAt:   { type: Date, default: Date.now }
});
const Admin = mongoose.model('Admin', adminSchema);

const companies = [
    { companyName: 'Infosys',    fullName: 'Infosys Admin',    email: 'admin@infosys.com',    password: 'Infosys@123',    industry: 'IT Services' },
    { companyName: 'TCS',        fullName: 'TCS Admin',        email: 'admin@tcs.com',        password: 'Tcs@123',        industry: 'IT Services' },
    { companyName: 'Accenture',  fullName: 'Accenture Admin',  email: 'admin@accenture.com',  password: 'Accenture@123',  industry: 'Consulting' },
    { companyName: 'Wipro',      fullName: 'Wipro Admin',      email: 'admin@wipro.com',      password: 'Wipro@123',      industry: 'IT Services' },
    { companyName: 'Cognizant',  fullName: 'Cognizant Admin',  email: 'admin@cognizant.com',  password: 'Cognizant@123',  industry: 'IT Services' },
    { companyName: 'Capgemini',  fullName: 'Capgemini Admin',  email: 'admin@capgemini.com',  password: 'Capgemini@123',  industry: 'IT Services' },
    { companyName: 'HCL Tech',   fullName: 'HCL Admin',        email: 'admin@hcltech.com',    password: 'Hcl@123',        industry: 'IT Services' },
    { companyName: 'Deloitte',   fullName: 'Deloitte Admin',   email: 'admin@deloitte.com',   password: 'Deloitte@123',   industry: 'Consulting' },
    { companyName: 'IBM',        fullName: 'IBM Admin',        email: 'admin@ibm.com',        password: 'Ibm@123',        industry: 'Technology' },
    { companyName: 'Google',     fullName: 'Google Admin',     email: 'admin@google.com',     password: 'Google@123',     industry: 'Technology' },
    { companyName: 'Amazon',     fullName: 'Amazon Admin',     email: 'admin@amazon.com',     password: 'Amazon@123',     industry: 'E-Commerce' },
    { companyName: 'Microsoft',  fullName: 'Microsoft Admin',  email: 'admin@microsoft.com',  password: 'Microsoft@123',  industry: 'Technology' },
    { companyName: 'Oracle',     fullName: 'Oracle Admin',     email: 'admin@oracle.com',     password: 'Oracle@123',     industry: 'Technology' },
    { companyName: 'ABB',        fullName: 'ABB Admin',        email: 'admin@abb.com',        password: 'Abb@123',        industry: 'Engineering' },
    { companyName: 'Bosch',      fullName: 'Bosch Admin',      email: 'admin@bosch.com',      password: 'Bosch@123',      industry: 'Engineering' },
    { companyName: 'Siemens',    fullName: 'Siemens Admin',    email: 'admin@siemens.com',    password: 'Siemens@123',    industry: 'Engineering' },
    { companyName: 'Samsung',    fullName: 'Samsung Admin',    email: 'admin@samsung.com',    password: 'Samsung@123',    industry: 'Electronics' },
    { companyName: 'Intel',      fullName: 'Intel Admin',      email: 'admin@intel.com',      password: 'Intel@123',      industry: 'Semiconductors' },
    { companyName: 'Qualcomm',   fullName: 'Qualcomm Admin',   email: 'admin@qualcomm.com',   password: 'Qualcomm@123',   industry: 'Semiconductors' },
    { companyName: 'Ericsson',   fullName: 'Ericsson Admin',   email: 'admin@ericsson.com',   password: 'Ericsson@123',   industry: 'Telecom' },
    { companyName: 'Mahindra',   fullName: 'Mahindra Admin',   email: 'admin@mahindra.com',   password: 'Mahindra@123',   industry: 'Automotive' },
    { companyName: 'TATA Motors',fullName: 'TATA Admin',       email: 'admin@tatamotors.com', password: 'Tata@123',       industry: 'Automotive' },
    { companyName: 'L&T',        fullName: 'L&T Admin',        email: 'admin@lnt.com',        password: 'Lnt@123',        industry: 'Engineering' },
    { companyName: 'ISRO',       fullName: 'ISRO Admin',       email: 'admin@isro.gov.in',    password: 'Isro@123',       industry: 'Space Research' },
];

async function seed() {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB Connected');

    let created = 0, skipped = 0;

    for (const c of companies) {
        const exists = await Admin.findOne({ email: c.email });
        if (exists) {
            console.log(`⏭  Skipped (already exists): ${c.email}`);
            skipped++;
            continue;
        }
        const hashed = await bcrypt.hash(c.password, 10);
        await Admin.create({ ...c, password: hashed });
        console.log(`✅ Created: ${c.companyName} → ${c.email} / ${c.password}`);
        created++;
    }

    console.log(`\n🎉 Done! Created: ${created}, Skipped: ${skipped}`);
    await mongoose.disconnect();
}

seed().catch(err => {
    console.error('❌ Seed error:', err);
    process.exit(1);
});
