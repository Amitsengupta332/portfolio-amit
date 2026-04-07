export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto text-center text-sm">
        
        © {new Date().getFullYear()} Amit Sen. All rights reserved.
      
      </div>
    </footer>
  );
}