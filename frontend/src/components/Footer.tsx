export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs tracking-wide uppercase text-gray-400">
          &copy; {new Date().getFullYear()} Yes4Fashion. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
