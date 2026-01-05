import { Link } from 'react-router-dom';
import { Cloud } from 'lucide-react';

const Navbar = ({ onOpenPricing }) => {
    return (
        <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
            <Link to="/" className="flex items-center gap-2 text-[#6366f1] font-bold text-xl cursor-pointer">
                <div className="relative">
                    <Cloud className="w-8 h-8 fill-current" />
                </div>
                <span className="tracking-tight text-2xl" style={{ fontFamily: 'Inter, sans-serif' }}>ConvertBox</span>
            </Link>
            <div className="hidden md:flex gap-10 text-gray-800 font-medium text-sm">
                <Link to="/" className="hover:text-[#6366f1] transition-colors">Home</Link>
                <Link to="/api" className="hover:text-[#6366f1] transition-colors">APIs</Link>
                <Link to="/pricing" className="hover:text-[#6366f1] transition-colors">Pricings</Link>
                <Link to="/about" className="hover:text-[#6366f1] transition-colors">About</Link>
            </div>
            <div className="flex items-center gap-4">
                <button onClick={onOpenPricing} className="bg-[#6366f1] text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#4f46e5] flex items-center gap-2 shadow-sm transition-all hover:shadow-md">
                    <span className="text-xs">★</span> Go Premium
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
