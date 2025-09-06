// src/components/Layout/Footer.tsx
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-8">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Portfolio Dashboard. All rights reserved.</p>
        <p className="text-sm text-gray-400 mt-1">
          Data provided by Yahoo Finance and Google Finance
        </p>
      </div>
    </footer>
  );
};

export default Footer;