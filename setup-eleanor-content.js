const mongoose = require('mongoose');
const Content = require('./models/Content');
const Page = require('./models/Page');
const Employee = require('./models/Employee');
require('dotenv').config();

const eleanorContent = [
  // Homepage Content
  {
    key: 'home_title',
    title: 'Hoofdtitel Homepage',
    content: 'Nice to meet you!',
    type: 'text'
  },
  {
    key: 'home_subtitle',
    title: 'Ondertitel Homepage',
    content: 'With a handful driven entrepreneurs we founded Eleanor Consulting, a truly human driven consulting boutique, end of 2019.',
    type: 'text'
  },
  {
    key: 'home_description',
    title: 'Homepage Beschrijving',
    content: 'After a careful preparation period of 6 months we started modestly, with some dedicated freelancers who already earned their marks in their specific field of expertise. In 2023, we are proud to be with almost ten consultants, being 100% dedicated to our clients.',
    type: 'text'
  },
  {
    key: 'home_mission',
    title: 'Homepage Missie',
    content: 'At Eleanor consulting we have the ambition to grow in a steady way by going the extra mile for high demanding clients, recruiting top notch employees, collaborating with dedicated freelancers and relying on non-main-stream recruiters.',
    type: 'text'
  },
  {
    key: 'home_philosophy',
    title: 'Homepage Filosofie',
    content: 'We believe our success is thanks to the way our consultants blend with our clients. They are much more than a summer crush. It\'s in our DNA to be your wing(wo)man and to be IN the project instead of just passing by and filling a resource gap.',
    type: 'text'
  },

  // Why Choose Us Section
  {
    key: 'why_choose_title',
    title: 'Waarom Kiezen Titel',
    content: 'Why choose us?',
    type: 'text'
  },
  {
    key: 'value_1_title',
    title: 'Waarde 1 Titel',
    content: 'Results',
    type: 'text'
  },
  {
    key: 'value_1_description',
    title: 'Waarde 1 Beschrijving',
    content: 'We deliver measurable results that drive your business forward. Our consultants are committed to achieving tangible outcomes that exceed expectations.',
    type: 'text'
  },
  {
    key: 'value_2_title',
    title: 'Waarde 2 Titel',
    content: 'Integrity',
    type: 'text'
  },
  {
    key: 'value_2_description',
    title: 'Waarde 2 Beschrijving',
    content: 'Honesty and transparency are at the core of everything we do. We build trust through open communication and ethical business practices.',
    type: 'text'
  },
  {
    key: 'value_3_title',
    title: 'Waarde 3 Titel',
    content: 'Dialogue',
    type: 'text'
  },
  {
    key: 'value_3_description',
    title: 'Waarde 3 Beschrijving',
    content: 'We believe in the power of meaningful conversations. Through active dialogue, we understand your needs and co-create solutions that work.',
    type: 'text'
  },

  // Services Content
  {
    key: 'services_title',
    title: 'Diensten Titel',
    content: 'Our Services',
    type: 'text'
  },
  {
    key: 'service_ict_title',
    title: 'ICT Consulting Titel',
    content: 'ICT Consulting',
    type: 'text'
  },
  {
    key: 'service_ict_description',
    title: 'ICT Consulting Beschrijving',
    content: 'Strategic technology consulting to help your organization leverage digital transformation. From IT strategy to implementation, we guide you through complex technological challenges.',
    type: 'text'
  },
  {
    key: 'service_marcom_title',
    title: 'MarCom Consulting Titel',
    content: 'MarCom Consulting',
    type: 'text'
  },
  {
    key: 'service_marcom_description',
    title: 'MarCom Consulting Beschrijving',
    content: 'Marketing and communication expertise to elevate your brand and reach your target audience effectively. We help you tell your story in a compelling way.',
    type: 'text'
  },

  // About Us Content
  {
    key: 'about_title',
    title: 'Over Ons Titel',
    content: 'About Eleanor Consulting',
    type: 'text'
  },
  {
    key: 'about_subtitle',
    title: 'Over Ons Ondertitel',
    content: 'A truly human driven consulting boutique',
    type: 'text'
  },
  {
    key: 'company_overview_title',
    title: 'Bedrijfsoverzicht Titel',
    content: 'Company Overview',
    type: 'text'
  },
  {
    key: 'company_overview_content',
    title: 'Bedrijfsoverzicht Content',
    content: 'Founded in 2019, Eleanor Consulting has grown from a small team of dedicated freelancers to a boutique consulting firm with nearly ten specialized consultants. Our human-driven approach sets us apart in the consulting industry.',
    type: 'text'
  },
  {
    key: 'mission_values_title',
    title: 'Missie & Waarden Titel',
    content: 'Mission & Values',
    type: 'text'
  },
  {
    key: 'mission_values_content',
    title: 'Missie & Waarden Content',
    content: 'Our mission is to provide exceptional consulting services that blend seamlessly with our clients\' teams. We value integrity, results, and meaningful dialogue in everything we do.',
    type: 'text'
  },

  // Contact Content
  {
    key: 'contact_title',
    title: 'Contact Titel',
    content: 'Get in Touch',
    type: 'text'
  },
  {
    key: 'contact_subtitle',
    title: 'Contact Ondertitel',
    content: 'Ready to work together? Let\'s start a conversation.',
    type: 'text'
  },
  {
    key: 'contact_email',
    title: 'Contact Email',
    content: 'info@eleanorconsulting.be',
    type: 'contact'
  },
  {
    key: 'contact_phone',
    title: 'Contact Telefoon',
    content: '+32 (0) 123 456 789',
    type: 'contact'
  },
  {
    key: 'contact_address',
    title: 'Contact Adres',
    content: 'Belgium',
    type: 'contact'
  },

  // Footer Content
  {
    key: 'footer_company_name',
    title: 'Footer Bedrijfsnaam',
    content: 'Eleanor Consulting',
    type: 'text'
  },
  {
    key: 'footer_tagline',
    title: 'Footer Tagline',
    content: 'A truly human driven consulting boutique',
    type: 'text'
  }
];

const eleanorPages = [
  {
    title: 'About Us',
    slug: 'about-us',
    content: `
      <h2>About Eleanor Consulting</h2>
      <p>A truly human driven consulting boutique</p>
      
      <h3>Company Overview</h3>
      <p>Founded in 2019, Eleanor Consulting has grown from a small team of dedicated freelancers to a boutique consulting firm with nearly ten specialized consultants. Our human-driven approach sets us apart in the consulting industry.</p>
      
      <h3>Mission & Values</h3>
      <p>Our mission is to provide exceptional consulting services that blend seamlessly with our clients' teams. We value integrity, results, and meaningful dialogue in everything we do.</p>
      
      <h3>Our Team</h3>
      <p>We are proud to be with almost ten consultants, being 100% dedicated to our clients. Our team consists of experienced professionals who have earned their marks in their specific fields of expertise.</p>
    `,
    metaDescription: 'Learn about Eleanor Consulting, a human-driven consulting boutique founded in 2019.',
    isPublished: true,
    order: 1
  },
  {
    title: 'Services',
    slug: 'services',
    content: `
      <h2>Our Services</h2>
      <p>We offer specialized consulting services tailored to your needs.</p>
      
      <h3>ICT Consulting</h3>
      <p>Strategic technology consulting to help your organization leverage digital transformation. From IT strategy to implementation, we guide you through complex technological challenges.</p>
      
      <h3>MarCom Consulting</h3>
      <p>Marketing and communication expertise to elevate your brand and reach your target audience effectively. We help you tell your story in a compelling way.</p>
    `,
    metaDescription: 'Discover our ICT and MarCom consulting services.',
    isPublished: true,
    order: 2
  },
  {
    title: 'Careers',
    slug: 'careers',
    content: `
      <h2>Join Our Team</h2>
      <p>We are always looking for talented individuals who share our passion for excellence and human-driven consulting.</p>
      
      <h3>Why Work With Us?</h3>
      <ul>
        <li>Work with high-demanding clients</li>
        <li>Collaborate with top-notch professionals</li>
        <li>Be part of a growing boutique firm</li>
        <li>Enjoy a human-driven work environment</li>
      </ul>
      
      <p>If you're interested in joining our team, please contact us at info@eleanorconsulting.be</p>
    `,
    metaDescription: 'Explore career opportunities at Eleanor Consulting.',
    isPublished: true,
    order: 3
  }
];

const eleanorEmployees = [
  {
    name: 'Eleanor',
    position: 'Founder & Lead Consultant',
    email: 'eleanor@eleanorconsulting.be',
    bio: 'Founder of Eleanor Consulting with extensive experience in strategic consulting and business development.',
    order: 1,
    isActive: true
  },
  {
    name: 'Senior ICT Consultant',
    position: 'ICT Consulting Lead',
    email: 'ict@eleanorconsulting.be',
    bio: 'Expert in digital transformation and IT strategy with over 10 years of experience.',
    order: 2,
    isActive: true
  },
  {
    name: 'MarCom Specialist',
    position: 'Marketing & Communication Lead',
    email: 'marcom@eleanorconsulting.be',
    bio: 'Creative marketing professional specializing in brand development and communication strategy.',
    order: 3,
    isActive: true
  }
];

const setupEleanorContent = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/consultancy_cms');
    console.log('Connected to MongoDB');

    // Clear existing content
    await Content.deleteMany({});
    await Page.deleteMany({});
    await Employee.deleteMany({});
    console.log('Cleared existing content');

    // Insert Eleanor content
    await Content.insertMany(eleanorContent);
    console.log(`Created ${eleanorContent.length} content items`);

    // Insert Eleanor pages
    await Page.insertMany(eleanorPages);
    console.log(`Created ${eleanorPages.length} pages`);

    // Insert Eleanor employees
    await Employee.insertMany(eleanorEmployees);
    console.log(`Created ${eleanorEmployees.length} employees`);

    console.log('Eleanor Consulting content setup completed successfully!');

  } catch (error) {
    console.error('Error setting up Eleanor content:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

setupEleanorContent();
