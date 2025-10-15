const mongoose = require('mongoose');
const Content = require('./models/Content');
require('dotenv').config();

const defaultContent = [
  {
    key: 'home_title',
    title: 'Hoofdtitel Homepage',
    content: 'Welkom bij RISKIT BV',
    type: 'text'
  },
  {
    key: 'home_subtitle',
    title: 'Ondertitel Homepage',
    content: 'Uw betrouwbare partner voor consultancy en advies',
    type: 'text'
  },
  {
    key: 'services_title',
    title: 'Titel Diensten Sectie',
    content: 'Onze Diensten',
    type: 'text'
  },
  {
    key: 'services_subtitle',
    title: 'Ondertitel Diensten',
    content: 'Professionele consultancy diensten op maat',
    type: 'text'
  },
  {
    key: 'service_1_title',
    title: 'Dienst 1 Titel',
    content: 'Bedrijfsadvies',
    type: 'text'
  },
  {
    key: 'service_1_description',
    title: 'Dienst 1 Beschrijving',
    content: 'Strategisch advies voor uw bedrijfsvoering en groei.',
    type: 'text'
  },
  {
    key: 'service_2_title',
    title: 'Dienst 2 Titel',
    content: 'Procesoptimalisatie',
    type: 'text'
  },
  {
    key: 'service_2_description',
    title: 'Dienst 2 Beschrijving',
    content: 'Verbeter uw bedrijfsprocessen voor meer efficiëntie.',
    type: 'text'
  },
  {
    key: 'service_3_title',
    title: 'Dienst 3 Titel',
    content: 'Teamontwikkeling',
    type: 'text'
  },
  {
    key: 'service_3_description',
    title: 'Dienst 3 Beschrijving',
    content: 'Ontwikkel uw team voor betere prestaties.',
    type: 'text'
  },
  {
    key: 'about_preview_title',
    title: 'Over Ons Preview Titel',
    content: 'Over RISKIT BV',
    type: 'text'
  },
  {
    key: 'about_preview_text',
    title: 'Over Ons Preview Tekst',
    content: 'Met jarenlange ervaring in de consultancy sector helpen wij bedrijven bij het realiseren van hun doelen. Onze aanpak is praktisch, resultaatgericht en altijd op maat.',
    type: 'text'
  },
  {
    key: 'cta_title',
    title: 'Call-to-Action Titel',
    content: 'Klaar om te beginnen?',
    type: 'text'
  },
  {
    key: 'cta_subtitle',
    title: 'Call-to-Action Ondertitel',
    content: 'Neem vandaag nog contact met ons op voor een vrijblijvend gesprek.',
    type: 'text'
  },
  {
    key: 'contact_title',
    title: 'Contact Pagina Titel',
    content: 'Contact',
    type: 'text'
  },
  {
    key: 'contact_subtitle',
    title: 'Contact Pagina Ondertitel',
    content: 'Neem contact met ons op voor meer informatie',
    type: 'text'
  },
  {
    key: 'contact_email',
    title: 'Contact Email',
    content: 'info@riskitbv.nl',
    type: 'contact'
  },
  {
    key: 'contact_phone',
    title: 'Contact Telefoon',
    content: '+31 (0) 123 456 789',
    type: 'contact'
  },
  {
    key: 'contact_address',
    title: 'Contact Adres',
    content: 'Hoofdstraat 123, 1234 AB Amsterdam',
    type: 'contact'
  },
  {
    key: 'contact_kvk',
    title: 'KvK Nummer',
    content: '12345678',
    type: 'contact'
  },
  {
    key: 'opening_hours_weekdays',
    title: 'Openingstijden Werkdagen',
    content: 'Maandag - Vrijdag: 09:00 - 17:00',
    type: 'contact'
  },
  {
    key: 'opening_hours_weekend',
    title: 'Openingstijden Weekend',
    content: 'Zaterdag: 10:00 - 14:00',
    type: 'contact'
  },
  {
    key: 'opening_hours_sunday',
    title: 'Openingstijden Zondag',
    content: 'Zondag: Gesloten',
    type: 'contact'
  }
];

const setupContent = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/consultancy_cms');
    console.log('Connected to MongoDB');

    // Clear existing content
    await Content.deleteMany({});
    console.log('Cleared existing content');

    // Insert default content
    await Content.insertMany(defaultContent);
    console.log('Default content created successfully!');
    console.log(`Created ${defaultContent.length} content items`);

  } catch (error) {
    console.error('Error setting up content:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

setupContent();
