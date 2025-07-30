import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import falconsLogo from '/images/falcons-logo.png'; // Make sure this path is correct

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0d1b2a] border-t border-[#f4a261]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src={falconsLogo} 
                alt="Falcons Cricket Club Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="text-white font-bold text-xl">Falcons CC</span>
            </div>
            <p className="text-gray-300 mb-4">
              Kanjirappally, Kottayam,<br /> Established 2022 <br />

                      Reg no. KTM/TC/183/2023.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: 'https://facebook.com/falconskanjirappally' },
                { icon: Twitter, href: 'https://twitter.com/falcons_thrissur' },
                { icon: Instagram, href: 'https://instagram.com/falconscricket_thrissur' },
                { icon: Youtube, href: 'https://youtube.com/@falconscricketclub' }
              ].map(({ icon: Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#f4a261] transition-colors"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Matches', 'Players', 'Tournament', 'Sponsors', 'Gallery'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-[#f4a261] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tournament Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Current Tournament</h3>
            <ul className="space-y-2 text-gray-300">
              <li>KCA D Division League Champions 2024</li>
              <li>Position: 1st</li>
              <li>Next Match: 15 Jan 2025</li>
              <li>vs Thrissur Tigers</li>
              <li>At: Municipal Stadium</li>
            </ul>
          </div>

          {/* Contact Info - Kerala version */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 text-[#f4a261] mr-2" />
                <span>+91 73061 21964</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 text-[#f4a261] mr-2" />
                <span>contact@falconskjr.com</span>
              </div>
              <div className="flex items-start text-gray-300">
                <MapPin className="h-4 w-4 text-[#f4a261] mr-2 mt-1" />
                <span>
                  Falcons Cricket Academy<br />
                  Near Municipal Ground,<br />
                  Kanjirappally, Thrissur<br />
                  Kerala - 680721
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#f4a261]/20 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Falcons Cricket Club Kanjirappally. All rights reserved. 
            <span className="block mt-1">Affiliated with Kerala Cricket Association</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;