"use client";

import { Wrench, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Reviews", id: "reviews" },
    { label: "Pricing", id: "pricing" },
    { label: "Contact", id: "contact" },
  ];

  const services = [
    "Brake Repair",
    "Engine Diagnostics",
    "Oil Change",
    "Tire Services",
    "Transmission",
    "AC Repair",
  ];

  return (
    <footer className="bg-[#0a1628] border-t border-[#2a3f5f]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-[#00D9FF] to-[#0066CC] p-2 rounded-lg">
                <Wrench className="h-5 w-5 text-[#0a1628]" />
              </div>
              <span className="text-xl font-bold text-white">AutoCare Pro</span>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Your trusted partner for professional automotive care. Quality service, honest
              pricing, and expert technicians.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#1a2942] rounded-lg flex items-center justify-center hover:bg-[#00D9FF]/20 hover:border-[#00D9FF] border border-transparent transition-all duration-300 group"
              >
                <Facebook className="h-5 w-5 text-gray-400 group-hover:text-[#00D9FF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a2942] rounded-lg flex items-center justify-center hover:bg-[#00D9FF]/20 hover:border-[#00D9FF] border border-transparent transition-all duration-300 group"
              >
                <Twitter className="h-5 w-5 text-gray-400 group-hover:text-[#00D9FF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a2942] rounded-lg flex items-center justify-center hover:bg-[#00D9FF]/20 hover:border-[#00D9FF] border border-transparent transition-all duration-300 group"
              >
                <Instagram className="h-5 w-5 text-gray-400 group-hover:text-[#00D9FF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a2942] rounded-lg flex items-center justify-center hover:bg-[#00D9FF]/20 hover:border-[#00D9FF] border border-transparent transition-all duration-300 group"
              >
                <Linkedin className="h-5 w-5 text-gray-400 group-hover:text-[#00D9FF]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-[#00D9FF] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-[#00D9FF] transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#00D9FF] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  123 Auto Street, Mechanic City, MC 12345
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#00D9FF] flex-shrink-0" />
                <a href="tel:5551234567" className="text-gray-400 hover:text-[#00D9FF] text-sm">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#00D9FF] flex-shrink-0" />
                <a
                  href="mailto:info@autocarepro.com"
                  className="text-gray-400 hover:text-[#00D9FF] text-sm"
                >
                  info@autocarepro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#2a3f5f] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} AutoCare Pro. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-[#00D9FF] text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-[#00D9FF] text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-[#00D9FF] text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
