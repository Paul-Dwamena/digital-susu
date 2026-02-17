import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom"; // fixed import

const Footer = () => {
  return (
    <footer className="bg-[#E8F5E9] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm">
        
        {/* Brand & Mission */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0B6623] mb-3">
              DigitalSusu
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              DigitalSusu helps friends, church groups, teachers, market traders, 
              and communities run contribution circles digitally. 
              Transparent tracking, secure payments, and automated payouts — 
              all in one simple platform.
            </p>

            {/* CTA Button */}
            <Link
              to="/request-demo"
              className="inline-block px-6 py-3 bg-[#0B6623] text-white rounded-lg shadow hover:bg-green-700 transition font-semibold"
            >
              Get Started
            </Link>
          </div>

          <div className="flex gap-4 text-xl text-gray-600">
            <a href="#">
              <FaFacebook className="hover:text-[#0B6623] transition" />
            </a>
            <a href="#">
              <FaXTwitter className="hover:text-[#0B6623] transition" />
            </a>
            <a href="#">
              <FaInstagram className="hover:text-[#0B6623] transition" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-900">
            Quick Links
          </h3>
          <ul className="space-y-3 text-gray-600">
            <li className="hover:text-[#0B6623] transition">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-[#0B6623] transition">
              <Link to="/how-it-works">How It Works</Link>
            </li>
            <li className="hover:text-[#0B6623] transition">
              <Link to="/who-its-for">Who It’s For</Link>
            </li>
            <li className="hover:text-[#0B6623] transition">
              <Link to="/faq">FAQ</Link>
            </li>
            <li className="hover:text-[#0B6623] transition">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-900">
            Contact Us
          </h3>
          <p className="text-gray-600">
            Accra, Ghana
          </p>
          <p className="mt-2 text-gray-600">
            Email:{" "}
            <a
              href="mailto:support@digitalsusu.com"
              className="text-[#0B6623] hover:underline"
            >
              support@digitalsusu.com
            </a>
          </p>

          <div className="mt-6">
            <p className="text-gray-500 text-xs">
              Secure payments powered by trusted financial partners.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-300 mt-12 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} DigitalSusu. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
