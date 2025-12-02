'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="text-sm">
            <p>&copy; {new Date().getFullYear()} Neighborhood Service Finder. All rights reserved.</p>
          </div>
          <div className="text-sm font-semibold text-indigo-400">
            Powered By D3 Solutions
          </div>
        </div>
      </div>
    </footer>
  );
}
