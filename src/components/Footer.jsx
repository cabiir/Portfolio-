import { useState } from 'react';


const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    // Simulate API call to send email
    setTimeout(() => {
      // In a real app, you would send this to your backend
      console.log(`Subscribed email: ${email} sent to calimuusecabiir@gmail.com`);
      
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail('');

      // Reset subscription message after 5 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }, 1500);
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/252613916102`, '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-gray-700 pb-8">
          <div className="flex items-center mb-6 md:mb-0">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              Abiir .
            </h2>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
              Home
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
              About
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
              Skills
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
              Contact
            </a>
            <button 
              onClick={openWhatsApp}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              {/* <FontAwesomeIcon icon={faWhatsapp} className="text-white text-lg" /> */}
              <i class="fa-brands fa-whatsapp  text-white text-lg"></i>
              +252 61 3916102
            </button>
          </nav>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">About Us</h3>
            <p className="text-gray-400">
              We create modern and responsive web applications with beautiful designs and smooth animations.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <i class="fa-brands fa-instagram text-2xl "></i>
                {/* <FontAwesomeIcon icon={faInstagram} className="text-2xl" /> */}
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <i class="fa-brands fa-tiktok text-2xl"></i>
                {/* <FontAwesomeIcon icon={faTiktok} className="text-2xl" /> */}
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <i class="fa-brands fa-youtube text-2xl"></i>
                {/* <FontAwesomeIcon icon={faYoutube} className="text-2xl" /> */}
              </a>
              <button onClick={openWhatsApp} className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <i class="fa-brands fa-whatsapp text-2xl"></i>
                {/* <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" /> */}
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  About 
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  skills
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <svg className="w-5 h-5 mt-0.5 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                +252 61 3916102
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 mt-0.5 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                calimuusecabiir@gmail.com
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 mt-0.5 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                Mogadishu, Somalia
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Subscribe to Newsletter</h3>
            <p className="text-gray-400">
              Get updates on our latest projects and promotions.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-grow px-3 py-2 rounded-l-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium rounded-r-lg transition-all duration-300 disabled:opacity-70"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-5 w-5 mx-auto text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </div>
              {isSubscribed && (
                <div className="p-3 bg-green-500/10 text-green-400 rounded-lg flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Thank you for subscribing!
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Abiir . All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;