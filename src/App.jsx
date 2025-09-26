// GSTClone.jsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaFacebookF, FaYoutube, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

export default function GSTClone() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLink = (label, active = false) => (
    <a
      href="#"
      className={`px-4 py-2 font-medium transition-colors duration-200 ${
        active
          ? "bg-teal-400 text-blue-900"
          : "text-white hover:text-teal-300"
      }`}
    >
      {label}
    </a>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-[#0B1E59] text-white">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo + Title */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center p-1">
                <svg
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-blue-900"
                >
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                </svg>
              </div>
              <div className="hidden sm:block">
                <div className="text-3xl font-semibold leading-tight py-1">
                  Goods and Services Tax
                </div>
                <div className="text-xl opacity-80">
                  Government of India, States and Union Territories
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button className="bg-white text-blue-900 px-4 py-0.5 rounded font-medium">
                REGISTER
              </button>
              <button className="bg-white text-blue-900 px-4 py-0.5 rounded font-medium">
                LOGIN
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Navbar */}
        <nav className="bg-[#2C4E86]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hidden md:flex items-center h-12 space-x-1 text-sm">
              {navLink("Home")}
              {navLink("Services", true)}
              {navLink("GST Law")}
              {navLink("Downloads")}
              {navLink("Search Taxpayer")}
              {navLink("Help and Taxpayer Facilities")}
              {navLink("e-Invoice")}
              {navLink("News and Updates")}
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="flex flex-col md:hidden py-2 space-y-1 text-sm">
                {navLink("Home")}
                {navLink("Services", true)}
                {navLink("GST Law")}
                {navLink("Downloads")}
                {navLink("Search Taxpayer")}
                {navLink("Help and Taxpayer Facilities")}
                {navLink("e-Invoice")}
                {navLink("News and Updates")}
                <div className="flex gap-2 px-4 pt-2">
                  <button className="bg-white text-blue-900 px-4 py-2 rounded font-medium w-full">
                    REGISTER
                  </button>
                  <button className="bg-white/10 border border-white/25 text-white px-4 py-2 rounded w-full">
                    LOGIN
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <div className="text-xs sm:text-sm text-blue-700 mb-4">
            Home &gt; Services &gt; Registration
          </div>

          {/* Content Card */}
          <div className="bg-white border rounded shadow-sm p-4 sm:p-8 min-h-[300px]">
            <h2 className="text-lg sm:text-xl font-semibold mb-4">
              Registration Quick Links
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-blue-700">
              <li>
                <a href="#" className="hover:underline">
                  New Registration
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Track Application Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Application for Filing Clarifications
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Home State GSK selection for Promoter/Director of specific
                  COBs
                </a>
              </li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#14315D] text-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <h3 className="font-semibold mb-3 text-[#50C3E7]">About GST</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>GST Council Structure</li>
              <li>GST History</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-[#50C3E7]">
              Website Policies
            </h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Website Policy</li>
              <li>Terms and Conditions</li>
              <li>Hyperlink Policy</li>
              <li>Disclaimer</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-[#50C3E7]">Related Sites</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Central Board of Indirect Taxes and Customs</li>
              <li>State Tax Websites</li>
              <li>National Portal</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-[#50C3E7]">
              Help and Taxpayer Facilities
            </h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>System Requirements</li>
              <li>GST Knowledge Portal</li>
              <li>GST Media</li>
              <li>Site Map</li>
              <li>Grievance Nodal Officers</li>
              <li>Free Accounting and Billing Services</li>
              <li>GST Suvidha Providers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-[#50C3E7]">Contact Us</h3>
            <p className="text-sm opacity-90">
              Help Desk Number:
              <br />
              1800-103-4786
            </p>
            <p className="text-sm opacity-90 mt-4">
              Log/Track Your Issue:
              <br />
              Grievance Redressal Portal for GST
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4 text-blue-100">
              <a href="#" className="hover:text-white">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="hover:text-white">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="hover:text-white">
                <FaXTwitter size={18} />
              </a>
              <a href="#" className="hover:text-white">
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800">
          <div className="max-w-7xl mx-auto px-6 py-4 text-xs sm:text-sm text-blue-200 flex flex-col md:flex-row items-center justify-between">
            <div>© 2025-26 Goods and Services Tax Network</div>
            <div className="mt-2 md:mt-0">Site Last Updated on 27-08-2025</div>
            <div className="mt-2 md:mt-0">Designed &amp; Developed by GSTN</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

