import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-red-600 p-2 rounded-full">
                <Heart className="h-6 w-6 text-white fill-current" />
              </div>
              <div>
                <h2 className="text-xl font-bold">BloodConnect</h2>
                <p className="text-sm text-red-400">Save Lives, Donate Blood</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Connecting blood donors with those in urgent need. Our platform
              makes it easy to save lives by facilitating quick and efficient
              blood donations.
            </p>
            <div className="flex space-x-4">
              <div className="bg-gray-800 p-2 rounded-full">
                <Heart className="h-5 w-5 text-red-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-full">
                <Phone className="h-5 w-5 text-red-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-full">
                <Mail className="h-5 w-5 text-red-400" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  Register as Donor
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  Request Blood
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">+91 6361733472</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">darshangowda111@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-red-400 mt-0.5" />
                <span className="text-gray-300">
                  JSS Hospital
                  <br />
                  Mysore
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2025 BloodConnect. All rights reserved. Made with ❤️ for
            humanity.
          </p>
        </div>
      </div>
    </footer>
  );
}
