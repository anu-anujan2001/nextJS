import Link from "next/link";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-gray-200 border-t border-gray-700">
      <div className="container mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-1 text-white">
            About Us
          </h3>
          <p className="text-sm text-gray-400">
            We share the latest news and articles about tech, lifestyle, and more.
          </p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-1 text-white">
            Follow Us
          </h3>
          <div className="flex space-x-4 text-sm">
            <a href="#" className="hover:text-blue-400">Facebook</a>
            <a href="#" className="hover:text-blue-400">Twitter</a>
            <a href="#" className="hover:text-blue-400">Instagram</a>
            <a href="#" className="hover:text-blue-400">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-2">
        &copy; {new Date().getFullYear()} My Blog. All rights reserved.
      </div>
    </footer>
  );
}
