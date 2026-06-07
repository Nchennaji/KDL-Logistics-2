import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock, Truck } from "lucide-react";
import { useSiteData } from "./DataProvider";
import logoImg from "../assets/images/kin_express_logo_1780840417118.png";

export default function Footer() {
  const { data } = useSiteData();
  const contact = data?.contact;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-2 mb-4 group">
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center overflow-hidden p-1">
                <img src={logoImg} alt="KIN Express Logistics Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col justify-center text-left">
                <span className="text-xl font-bold leading-none">KIN Express Logistics</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Fast, trusted delivery and errand services across Kinshasa. Helping individuals and businesses save time.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 flex items-center">
              <div className="w-8 h-1 bg-brand-orange mr-3"></div>
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to="/pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 flex items-center">
              <div className="w-8 h-1 bg-brand-orange mr-3"></div>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-brand-orange mr-3 mt-1 shrink-0" />
                <span className="text-gray-300">{contact?.address || 'Kinshasa, DRC'}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-brand-orange mr-3 shrink-0" />
                <span className="text-gray-300">{contact?.phone || '+243 000 000 000'}</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-brand-orange mr-3 shrink-0" />
                <span className="text-gray-300">{contact?.email || 'info@kinexpresslogistics.com'}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 flex items-center">
              <div className="w-8 h-1 bg-brand-orange mr-3"></div>
              Business Hours
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-brand-orange mr-3 mt-1 shrink-0" />
                <span className="text-gray-300">{contact?.hours || 'Mon - Sat: 8:00 AM - 6:00 PM'}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} KIN Express Logistics. All Rights Reserved.
          </p>
          <div className="mt-4 md:mt-0 space-x-4 text-sm text-gray-400">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
