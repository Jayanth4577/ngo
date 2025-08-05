import React, { useState } from 'react';
import { Menu, HeartHandshake, Users, FileText } from 'lucide-react';

// Main App component
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <AboutUs />;
      case 'volunteer':
        return <VolunteerForm />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="font-sans antialiased text-gray-800 bg-gray-50 min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

// Navbar Component
const Navbar = ({ currentPage, setCurrentPage, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const navItems = [
    { name: 'Home', page: 'home', icon: <HeartHandshake size={20} /> },
    { name: 'About Us', page: 'about', icon: <Users size={20} /> },
    { name: 'Volunteer', page: 'volunteer', icon: <FileText size={20} /> },
  ];

  const handleNavItemClick = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false); // Close mobile menu on click
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-xl sm:text-2xl font-bold text-emerald-600">
              Caring Hearts NGO
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavItemClick(item.page)}
                className={`flex items-center space-x-2 py-2 px-3 rounded-lg transition duration-200 
                  ${currentPage === item.page 
                    ? 'bg-emerald-500 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-emerald-500 hover:bg-gray-100'
                  }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
            >
              <span className="sr-only">Open main menu</span>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavItemClick(item.page)}
                className={`w-full flex items-center space-x-2 py-2 px-3 rounded-md transition duration-200 
                  ${currentPage === item.page 
                    ? 'bg-emerald-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {item.icon}
                <span className="block text-left font-medium">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// Home Page Component
const Home = () => {
  return (
    <div className="text-center py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-700 leading-tight mb-4">
          Caring for our community, one heart at a time.
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          We are a non-profit organization dedicated to creating a positive impact through community outreach, environmental protection, and educational programs.
        </p>
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg hover:bg-emerald-700 transition duration-300 transform hover:scale-105">
            Learn More
          </button>
          <button className="bg-white text-emerald-600 border-2 border-emerald-600 px-8 py-3 rounded-full text-lg font-bold shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105">
            Donate Now
          </button>
        </div>
      </div>
      <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-6">
        <MissionCard title="Our Mission" description="To create sustainable solutions for community well-being and environmental health." />
        <MissionCard title="Our Vision" description="A world where every individual has the opportunity to thrive and succeed." />
        <MissionCard title="Our Values" description="We are driven by compassion, integrity, and a commitment to positive change." />
      </div>
    </div>
  );
};

// Mission Card Sub-component
const MissionCard = ({ title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300">
      <h3 className="text-xl font-bold text-emerald-700 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// About Us Page Component
const AboutUs = () => {
  return (
    <div className="bg-white p-6 sm:p-10 rounded-xl shadow-lg">
      <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-700 mb-6 text-center">
        About Caring Hearts
      </h2>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <img 
            src="https://placehold.co/600x400/22c55e/ffffff?text=Our+Team" 
            alt="A picture of the NGO team" 
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Founded in 2010, Caring Hearts NGO was born from a simple idea: that a small group of dedicated people can make a big difference. What started as a local food drive has grown into a powerful force for good, touching thousands of lives each year. We believe in empowering communities from the ground up.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our work is focused on three key areas: providing essential services to vulnerable populations, advocating for environmental sustainability, and promoting education as a tool for empowerment. We are a team of passionate volunteers and staff, all united by a common goal: building a better, more compassionate world for everyone.
          </p>
        </div>
      </div>
    </div>
  );
};

// Volunteer Form Component
const VolunteerForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend.
    // For this example, we'll just log it to the console.
    console.log('Volunteer Form Submitted:', formData);
    alert('Thank you for your interest in volunteering! We will be in touch shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' }); // Clear the form
  };

  return (
    <div className="bg-white p-6 sm:p-10 rounded-xl shadow-lg max-w-3xl mx-auto">
      <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-700 mb-6 text-center">
        Join Our Team
      </h2>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Your time and skills can make a real difference. Fill out the form below to become a volunteer.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Why do you want to volunteer?</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-emerald-700 transition duration-300 transform hover:scale-105"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-emerald-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; 2025 Caring Hearts NGO. All rights reserved.</p>
      </div>
    </footer>
  );
};
