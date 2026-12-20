const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hexinone').then(async () => {
    const db = mongoose.connection.db;

    const jobs = [
        { title:'Software Developer',      companyName:'Infosys',   location:'Bangalore', experience:'2-5 years', salary:'6-10 LPA',  type:'IT',     empType:'Full-Time', skills:'JavaScript,Java,Python,Node.js',          status:'active' },
        { title:'Data Analyst',            companyName:'TCS',       location:'Mumbai',    experience:'1-3 years', salary:'5-8 LPA',   type:'IT',     empType:'Full-Time', skills:'Data Analysis,SQL,Python,Machine Learning', status:'active' },
        { title:'Full Stack Developer',    companyName:'Cognizant', location:'Chennai',   experience:'3-7 years', salary:'8-15 LPA',  type:'IT',     empType:'Full-Time', skills:'React,Node.js,JavaScript,SQL',             status:'active' },
        { title:'Cloud Engineer',          companyName:'Wipro',     location:'Hyderabad', experience:'2-4 years', salary:'7-12 LPA',  type:'IT',     empType:'Full-Time', skills:'AWS,DevOps,Python',                        status:'active' },
        { title:'DevOps Engineer',         companyName:'Accenture', location:'Pune',      experience:'3-6 years', salary:'9-14 LPA',  type:'IT',     empType:'Full-Time', skills:'Docker,Kubernetes,CI/CD',                  status:'active' },
        { title:'AI/ML Engineer',          companyName:'IBM',       location:'Bangalore', experience:'2-5 years', salary:'10-18 LPA', type:'IT',     empType:'Full-Time', skills:'Python,TensorFlow,ML',                     status:'active' },
        { title:'Backend Developer',       companyName:'Capgemini', location:'Delhi',     experience:'2-4 years', salary:'7-11 LPA',  type:'IT',     empType:'Full-Time', skills:'Java,Python,Node.js,SQL',                  status:'active' },
        { title:'Database Administrator',  companyName:'Oracle',    location:'Hyderabad', experience:'3-6 years', salary:'8-13 LPA',  type:'IT',     empType:'Full-Time', skills:'SQL,Java,Python',                          status:'active' },
        { title:'Software Engineer',       companyName:'Google',    location:'Bangalore', experience:'2-6 years', salary:'20-40 LPA', type:'IT',     empType:'Full-Time', skills:'Python,Java,JavaScript,Machine Learning',  status:'active' },
        { title:'Product Manager',         companyName:'Microsoft', location:'Hyderabad', experience:'4-8 years', salary:'18-30 LPA', type:'IT',     empType:'Full-Time', skills:'Project Management,Business Analysis',     status:'active' },
        { title:'Security Analyst',        companyName:'Deloitte',  location:'Mumbai',    experience:'2-5 years', salary:'8-14 LPA',  type:'IT',     empType:'Full-Time', skills:'Cybersecurity,Python,SQL',                 status:'active' },
        { title:'Systems Analyst',         companyName:'Amazon',    location:'Bangalore', experience:'3-5 years', salary:'12-20 LPA', type:'IT',     empType:'Full-Time', skills:'Business Analysis,SQL,Java,AWS',           status:'active' },
        { title:'React Developer',         companyName:'Infosys',   location:'Pune',      experience:'1-4 years', salary:'5-9 LPA',   type:'IT',     empType:'Full-Time', skills:'React,JavaScript,Node.js',                 status:'active' },
        { title:'Python Developer',        companyName:'Wipro',     location:'Bangalore', experience:'1-4 years', salary:'5-10 LPA',  type:'IT',     empType:'Full-Time', skills:'Python,Machine Learning,SQL',              status:'active' },
        { title:'UI/UX Designer',          companyName:'Wipro',     location:'Mumbai',    experience:'2-5 years', salary:'6-11 LPA',  type:'IT',     empType:'Full-Time', skills:'UI/UX Design,JavaScript,React',            status:'active' },
        { title:'Android Developer',       companyName:'Cognizant', location:'Bangalore', experience:'2-5 years', salary:'7-13 LPA',  type:'IT',     empType:'Full-Time', skills:'Android Development,JavaScript',           status:'active' },
        { title:'Cybersecurity Engineer',  companyName:'Accenture', location:'Delhi',     experience:'2-5 years', salary:'9-15 LPA',  type:'IT',     empType:'Full-Time', skills:'Cybersecurity,Python,SQL',                 status:'active' },
        { title:'Data Scientist',          companyName:'Capgemini', location:'Bangalore', experience:'3-6 years', salary:'12-20 LPA', type:'IT',     empType:'Full-Time', skills:'Machine Learning,Python,Data Analysis,SQL', status:'active' },
        { title:'Customer Support Exec',   companyName:'Infosys',   location:'Bangalore', experience:'0-2 years', salary:'3-5 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Customer Support,Sales',                   status:'active' },
        { title:'Business Analyst',        companyName:'TCS',       location:'Mumbai',    experience:'2-4 years', salary:'6-10 LPA',  type:'Non-IT', empType:'Full-Time', skills:'Business Analysis,Finance',                status:'active' },
        { title:'HR Manager',              companyName:'Cognizant', location:'Chennai',   experience:'3-6 years', salary:'7-12 LPA',  type:'Non-IT', empType:'Full-Time', skills:'Human Resources,Operations Management',    status:'active' },
        { title:'Sales Executive',         companyName:'Wipro',     location:'Hyderabad', experience:'1-3 years', salary:'4-7 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Sales,Customer Support,Marketing',         status:'active' },
        { title:'Marketing Manager',       companyName:'Accenture', location:'Pune',      experience:'3-6 years', salary:'8-14 LPA',  type:'Non-IT', empType:'Full-Time', skills:'Marketing,Business Analysis',              status:'active' },
        { title:'Finance Analyst',         companyName:'Deloitte',  location:'Mumbai',    experience:'2-5 years', salary:'7-12 LPA',  type:'Non-IT', empType:'Full-Time', skills:'Finance,Accounting,Business Analysis',     status:'active' },
        { title:'Operations Manager',      companyName:'Amazon',    location:'Bangalore', experience:'4-8 years', salary:'12-20 LPA', type:'Non-IT', empType:'Full-Time', skills:'Operations Management,Project Management', status:'active' },
        { title:'Content Writer',          companyName:'IBM',       location:'Delhi',     experience:'1-3 years', salary:'3-6 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Content Writing,Marketing',                status:'active' },
        { title:'Accountant',              companyName:'Oracle',    location:'Hyderabad', experience:'2-5 years', salary:'5-9 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Accounting,Finance',                       status:'active' },
        { title:'Project Manager',         companyName:'Capgemini', location:'Bangalore', experience:'5-9 years', salary:'14-22 LPA', type:'Non-IT', empType:'Full-Time', skills:'Project Management,Operations Management',  status:'active' },
        { title:'HR Recruiter',            companyName:'Infosys',   location:'Pune',      experience:'1-3 years', salary:'4-7 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Human Resources,Customer Support',         status:'active' },
        { title:'Finance Executive',       companyName:'Infosys',   location:'Chennai',   experience:'1-4 years', salary:'4-8 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Finance,Accounting,Business Analysis',     status:'active' },
        { title:'Digital Marketing Executive', companyName:'Wipro', location:'Bangalore', experience:'1-3 years', salary:'4-8 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Marketing,Content Writing,Sales',          status:'active' },
        { title:'Payroll Specialist',      companyName:'Wipro',     location:'Hyderabad', experience:'2-4 years', salary:'5-9 LPA',   type:'Non-IT', empType:'Full-Time', skills:'Accounting,Finance,Human Resources',       status:'active' },
    ];

    // Add adminEmail field based on company
    const companyEmailMap = {
        'Infosys':'admin@infosys.com','TCS':'admin@tcs.com','Wipro':'admin@wipro.com',
        'Cognizant':'admin@cognizant.com','Accenture':'admin@accenture.com','Capgemini':'admin@capgemini.com',
        'IBM':'admin@ibm.com','Oracle':'admin@oracle.com','Google':'admin@google.com',
        'Microsoft':'admin@microsoft.com','Amazon':'admin@amazon.com','Deloitte':'admin@deloitte.com'
    };

    const docs = jobs.map(j => ({
        ...j,
        adminEmail: companyEmailMap[j.companyName] || '',
        createdAt: new Date()
    }));

    await db.collection('adminjobs').deleteMany({});
    await db.collection('adminjobs').insertMany(docs);
    console.log(`✅ Seeded ${docs.length} jobs into adminjobs collection`);
    mongoose.disconnect();
}).catch(e => console.error('Error:', e.message));
