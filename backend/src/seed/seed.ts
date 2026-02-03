import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin';
import Notice from '../models/Notice';
import Service from '../models/Service';
import Member from '../models/Member';
import Scheme from '../models/Scheme';
import Meeting from '../models/Meeting';
import Contact from '../models/Contact';
import Gallery from '../models/Gallery';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/panchayat_system';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI); 
    console.log('Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Notice.deleteMany({});
    await Service.deleteMany({});
    await Member.deleteMany({});
    await Scheme.deleteMany({});
    await Meeting.deleteMany({});
    await Contact.deleteMany({});
    await Gallery.deleteMany({});

    // Seed Admins for both sites
    const admins = [
      {
        username: 'panchayat-admin',
        password: await bcrypt.hash('panchayat@123', 10),
        siteCode: 'panchayat'
      },
      {
        username: 'gram-panchayat-admin',
        password: await bcrypt.hash('gram-panchayat@123', 10),
        siteCode: 'gram-panchayat'
      }
    ];
    await Admin.insertMany(admins);
    console.log('Admins seeded for both panchayat and gram-panchayat');

    // Seed Notices for both sites
    const panchayatNotices = [
      {
        title: 'New Water Supply Project',
        description: 'Announcement for upcoming water supply project in village.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice1.pdf',
        siteCode: 'panchayat'
      },
      {
        title: 'Gram Sabha Meeting',
        description: 'Scheduled Gram Sabha meeting on 15th December.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice2.pdf',
        siteCode: 'panchayat'
      },
      {
        title: 'Health Camp',
        description: 'Free health camp organized by panchayat.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice3.pdf',
        siteCode: 'panchayat'
      }
    ];
    await Notice.insertMany(panchayatNotices);
    console.log('Notices seeded for panchayat');

    const gramPanchayatNotices = [
      {
        title: 'Road Construction Project',
        description: 'New road construction work starting next month.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice1.pdf',
        siteCode: 'gram-panchayat'
      },
      {
        title: 'Village Development Meeting',
        description: 'Monthly development meeting scheduled.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice2.pdf',
        siteCode: 'gram-panchayat'
      },
      {
        title: 'Community Hall Renovation',
        description: 'Renovation work for community hall.',
        date: new Date(),
        pdf: '/uploads/pdfs/notice3.pdf',
        siteCode: 'gram-panchayat'
      }
    ];
    await Notice.insertMany(gramPanchayatNotices);
    console.log('Notices seeded for gram-panchayat');

    // Seed Services for both sites
    const panchayatServices = [
      {
        name: 'Birth Certificate',
        description: 'Apply for birth certificate',
        eligibility: 'Parents of child',
        documents: 'ID proof, hospital certificate',
        fees: '₹50',
        processingTime: '7 days',
        formPdf: '/uploads/pdfs/birth_cert_form.pdf',
        siteCode: 'panchayat'
      },
      {
        name: 'Death Certificate',
        description: 'Apply for death certificate',
        eligibility: 'Family members',
        documents: 'ID proof, hospital certificate',
        fees: '₹50',
        processingTime: '7 days',
        formPdf: '/uploads/pdfs/death_cert_form.pdf',
        siteCode: 'panchayat'
      },
      {
        name: 'Marriage Certificate',
        description: 'Apply for marriage certificate',
        eligibility: 'Bride and groom',
        documents: 'ID proof, witnesses',
        fees: '₹100',
        processingTime: '10 days',
        formPdf: '/uploads/pdfs/marriage_cert_form.pdf',
        siteCode: 'panchayat'
      }
    ];
    await Service.insertMany(panchayatServices);
    console.log('Services seeded for panchayat');

    const gramPanchayatServices = [
      {
        name: 'Caste Certificate',
        description: 'Apply for caste certificate',
        eligibility: 'Any citizen',
        documents: 'ID proof, residence proof',
        fees: '₹30',
        processingTime: '5 days',
        formPdf: '/uploads/pdfs/caste_cert_form.pdf',
        siteCode: 'gram-panchayat'
      },
      {
        name: 'Income Certificate',
        description: 'Apply for income certificate',
        eligibility: 'Any citizen',
        documents: 'ID proof, income proof',
        fees: '₹20',
        processingTime: '5 days',
        formPdf: '/uploads/pdfs/income_cert_form.pdf',
        siteCode: 'gram-panchayat'
      },
      {
        name: 'Residence Certificate',
        description: 'Apply for residence certificate',
        eligibility: 'Any citizen',
        documents: 'ID proof, address proof',
        fees: '₹25',
        processingTime: '7 days',
        formPdf: '/uploads/pdfs/residence_cert_form.pdf',
        siteCode: 'gram-panchayat'
      }
    ];
    await Service.insertMany(gramPanchayatServices);
    console.log('Services seeded for gram-panchayat');

    // Seed Members for both sites
    const panchayatMembers = [
      { name: 'Rajesh Sharma', position: 'Sarpanch', contact: '9876543210', image: '/uploads/images/people1.jpg', siteCode: 'panchayat' },
      { name: 'Priya Patel', position: 'Deputy Sarpanch', contact: '9876543211', image: '/uploads/images/people2.jpg', siteCode: 'panchayat' },
      { name: 'Amit Kumar', position: 'Gram Sevak', contact: '9876543212', image: '/uploads/images/people3.jpg', siteCode: 'panchayat' },
      { name: 'Sunita Devi', position: 'Member', contact: '9876543213', image: '/uploads/images/people4.jpg', siteCode: 'panchayat' }
    ];
    await Member.insertMany(panchayatMembers);
    console.log('Members seeded for panchayat');

    const gramPanchayatMembers = [
      { name: 'Vikram Singh', position: 'Sarpanch', contact: '9876543214', image: '/uploads/images/people5.jpg', siteCode: 'gram-panchayat' },
      { name: 'Meena Devi', position: 'Deputy Sarpanch', contact: '9876543215', image: '/uploads/images/people6.jpg', siteCode: 'gram-panchayat' },
      { name: 'Ramesh Kumar', position: 'Gram Sevak', contact: '9876543216', image: '/uploads/images/people7.jpg', siteCode: 'gram-panchayat' },
      { name: 'Kavita Yadav', position: 'Member', contact: '9876543217', image: '/uploads/images/people8.jpg', siteCode: 'gram-panchayat' }
    ];
    await Member.insertMany(gramPanchayatMembers);
    console.log('Members seeded for gram-panchayat');

    // Seed Schemes for both sites
    const panchayatSchemes = [
      {
        name: 'Swachh Bharat Mission',
        description: 'Clean village initiative',
        status: 'ongoing',
        images: ['/uploads/images/swachh_bharat.jpg'],
        siteCode: 'panchayat'
      },
      {
        name: 'MGNREGA',
        description: 'Employment guarantee scheme',
        status: 'ongoing',
        images: ['/uploads/images/road.png'],
        siteCode: 'panchayat'
      }
    ];
    await Scheme.insertMany(panchayatSchemes);
    console.log('Schemes seeded for panchayat');

    const gramPanchayatSchemes = [
      {
        name: 'Pradhan Mantri Awas Yojana',
        description: 'Housing for all scheme',
        status: 'ongoing',
        images: ['/uploads/images/solar.png'],
        siteCode: 'gram-panchayat'
      },
      {
        name: 'National Rural Livelihood Mission',
        description: 'Employment generation scheme',
        status: 'ongoing',
        images: ['/uploads/images/rojgar.png'],
        siteCode: 'gram-panchayat'
      }
    ];
    await Scheme.insertMany(gramPanchayatSchemes);
    console.log('Schemes seeded for gram-panchayat');

    // Seed Meetings for both sites
    const panchayatMeetings = [
      {
        title: 'Monthly Gram Sabha',
        date: new Date('2024-01-15'),
        resolutionsPdf: '/uploads/pdfs/notice1.pdf',
        siteCode: 'panchayat'
      }
    ];
    await Meeting.insertMany(panchayatMeetings);
    console.log('Meetings seeded for panchayat');

    const gramPanchayatMeetings = [
      {
        title: 'Quarterly Development Meeting',
        date: new Date('2024-02-20'),
        resolutionsPdf: '/uploads/pdfs/notice2.pdf',
        siteCode: 'gram-panchayat'
      }
    ];
    await Meeting.insertMany(gramPanchayatMeetings);
    console.log('Meetings seeded for gram-panchayat');

    // Seed Contact for both sites
    const panchayatContact = {
      address: 'Gram Panchayat Tandgaon, District XYZ, Maharashtra',
      phone: '022-12345678',
      email: 'gp.tandgaon@gmail.com',
      officeHours: '9 AM to 5 PM',
      siteCode: 'panchayat'
    };
    await Contact.create(panchayatContact);
    console.log('Contact seeded for panchayat');

    const gramPanchayatContact = {
      address: 'Gram Panchayat Village, District ABC, Maharashtra',
      phone: '022-98765432',
      email: 'gp.village@gmail.com',
      officeHours: '10 AM to 6 PM',
      siteCode: 'gram-panchayat'
    };
    await Contact.create(gramPanchayatContact);
    console.log('Contact seeded for gram-panchayat');

    // Seed Gallery for both sites
    const panchayatGallery = [
      { title: 'Village View', image: '/uploads/images/village.jpg', siteCode: 'panchayat' },
      { title: 'Community Hall', image: '/uploads/images/village1.jpg', siteCode: 'panchayat' },
      { title: 'School Building', image: '/uploads/images/village2.jpg', siteCode: 'panchayat' }
    ];
    await Gallery.insertMany(panchayatGallery);
    console.log('Gallery seeded for panchayat');

    const gramPanchayatGallery = [
      { title: 'Temple View', image: '/uploads/images/village3.jpeg', siteCode: 'gram-panchayat' },
      { title: 'Market Area', image: '/uploads/images/village1.jpg', siteCode: 'gram-panchayat' },
      { title: 'Health Center', image: '/uploads/images/village2.jpeg', siteCode: 'gram-panchayat' }
    ];
    await Gallery.insertMany(gramPanchayatGallery);
    console.log('Gallery seeded for gram-panchayat');

    console.log('Seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
