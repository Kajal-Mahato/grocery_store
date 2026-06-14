import React from 'react';
import { LuLeaf } from 'react-icons/lu';

const Footer = () => {
  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { text: "Home", url: "#" },
        { text: "Best Sellers", url: "#" },
        { text: "Offers & Deals", url: "#" },
        { text: "Contact Us", url: "#" },
        { text: "FAQs", url: "#" },
      ],
    },
    {
      title: "Need help?",
      links: [
        { text: "Delivery Information", url: "#" },
        { text: "Return & Refund Policy", url: "#" },
        { text: "Payment Methods", url: "#" },
        { text: "Track your Order", url: "#" },
        { text: "Contact Us", url: "#" },
      ],
    },
    {
      title: "Follow Us",
      links: [
        { text: "Instagram", url: "#" },
        { text: "Twitter", url: "#" },
        { text: "Facebook", url: "#" },
        { text: "YouTube", url: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200 mt-auto">
      <div className="px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <LuLeaf size={28} className="text-primary" />
              <span className="text-2xl font-bold text-gray-800">GreenCart</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-6">
              We deliver fresh groceries and snacks straight to your door. Trusted by thousands, we aim to make your shopping experience simple and affordable.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-gray-800 mb-4">{section.title}</h3>
              <ul className="flex flex-col gap-3">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.url} className="text-gray-500 text-sm hover:text-primary transition-colors">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>Copyright &copy; {new Date().getFullYear()} GreenCart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
