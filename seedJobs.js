const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Job = require('./models/Job');
const User = require('./models/User');

dotenv.config();

const sampleJobs = [
  {
    title: 'Frontend Developer',
    company: 'TechCorp',
    location: 'New York, NY',
    salary: '$70,000 - $90,000',
    description: 'We are looking for a skilled Frontend Developer to join our team.',
    requirements: 'React, JavaScript, HTML, CSS, 2+ years experience',
    type: 'Full-time'
  },
  {
    title: 'Backend Developer',
    company: 'DataSoft',
    location: 'San Francisco, CA',
    salary: '$80,000 - $100,000',
    description: 'Join our backend team to build scalable applications.',
    requirements: 'Node.js, MongoDB, Express, 3+ years experience',
    type: 'Full-time'
  },
  {
    title: 'UI/UX Designer',
    company: 'DesignHub',
    location: 'Los Angeles, CA',
    salary: '$60,000 - $80,000',
    description: 'Create amazing user experiences for our products.',
    requirements: 'Figma, Adobe Creative Suite, Portfolio required',
    type: 'Full-time'
  }
];

const seedJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find an admin user or create a dummy one
    let adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) {
      adminUser = new User({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'hashedpassword',
        role: 'admin'
      });
      await adminUser.save();
    }

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Add sample jobs
    const jobsWithCreator = sampleJobs.map(job => ({
      ...job,
      createdBy: adminUser._id
    }));

    await Job.insertMany(jobsWithCreator);
    console.log('Sample jobs added successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding jobs:', error);
    process.exit(1);
  }
};

seedJobs();