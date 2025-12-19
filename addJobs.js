const mongoose = require('mongoose');
const Job = require('./models/Job');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/job-portal');

const addJobs = async () => {
  try {
    let admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      admin = new User({
        name: 'Admin',
        email: 'admin@test.com',
        password: '123456',
        role: 'admin'
      });
      await admin.save();
    }

    let testUser = await User.findOne({ email: 'user@test.com' });
    if (!testUser) {
      testUser = new User({
        name: 'Test User',
        email: 'user@test.com',
        password: '123456',
        role: 'user'
      });
      await testUser.save();
    }

    const jobs = [
      {
        title: 'Frontend Developer',
        company: 'TechCorp',
        location: 'New York',
        salary: '$70,000',
        description: 'Build amazing user interfaces',
        requirements: 'React, JavaScript',
        type: 'Full-time',
        createdBy: admin._id
      },
      {
        title: 'Backend Developer',
        company: 'DataSoft',
        location: 'California',
        salary: '$80,000',
        description: 'Build scalable APIs',
        requirements: 'Node.js, MongoDB',
        type: 'Full-time',
        createdBy: admin._id
      },
      {
        title: 'Full Stack Developer',
        company: 'WebSolutions',
        location: 'Texas',
        salary: '$75,000',
        description: 'Work on both frontend and backend',
        requirements: 'MERN Stack, 2+ years experience',
        type: 'Full-time',
        createdBy: admin._id
      },
      {
        title: 'UI/UX Designer',
        company: 'DesignStudio',
        location: 'Remote',
        salary: '$60,000',
        description: 'Create beautiful user experiences',
        requirements: 'Figma, Adobe XD, Portfolio',
        type: 'Full-time',
        createdBy: admin._id
      },
      {
        title: 'Data Analyst',
        company: 'DataCorp',
        location: 'Chicago',
        salary: '$65,000',
        description: 'Analyze business data and create insights',
        requirements: 'Python, SQL, Excel',
        type: 'Full-time',
        createdBy: admin._id
      },
      {
        title: 'DevOps Engineer',
        company: 'CloudTech',
        location: 'Seattle',
        salary: '$90,000',
        description: 'Manage cloud infrastructure',
        requirements: 'AWS, Docker, Kubernetes',
        type: 'Full-time',
        createdBy: admin._id
      }
    ];

    await Job.deleteMany({});
    await Job.insertMany(jobs);
    console.log('Jobs and test users added successfully');
    console.log('Test credentials:');
    console.log('Admin: admin@test.com / 123456');
    console.log('User: user@test.com / 123456');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

addJobs();