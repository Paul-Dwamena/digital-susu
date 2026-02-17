export default function DashboardFooter() {
  return (
    <footer className="bg-white shadow-inner py-6 px-6 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-gray-500 text-sm">
        {/* Left side */}
        <span>© 2026 Digital Susu. All rights reserved.</span>

        {/* Right side links */}
        <div className="flex flex-wrap gap-4">
          <a href="#" className="hover:text-green-700 transition-colors duration-200">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-green-700 transition-colors duration-200">
            Terms of Service
          </a>
          <a href="#" className="hover:text-green-700 transition-colors duration-200">
            Help Center
          </a>
        </div>
      </div>
    </footer>
  );
}
