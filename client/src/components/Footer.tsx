import React from "react";

function Footer() {
  const quickLinks = [
    { href: "#", label: "Home" },
    { href: "#", label: "About" },
    { href: "#", label: "Upload Faces" },
    { href: "#", label: "FAQs" },
  ];

  const socialLinks = [
    { href: "#", label: "LinkedIn" },
    { href: "#", label: "GitHub" },
  ];

  return (
    <footer className="bg-dark text-gray-400 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            About Vision for All
          </h2>
          <p className="mb-4">
            Vision for All is a revolutionary platform that leverages computer
            vision technology to assist the visually impaired. Our system helps
            recognize faces and objects, providing real-time audio descriptions
            to users through a speaker. This website also enables users to
            upload more faces with corresponding names to enhance recognition
            capabilities.
          </p>
        </div>
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Quick Links</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Connect with Us
          </h2>
          <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Contact</h2>
          <p>Vision for All Project</p>
          <p>Email: arunrathaur92.6@gmial.com</p>
        </div>
      </div>
      <p className="text-center text-xs pt-8">
        © 2024 Vision for All. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
