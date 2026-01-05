import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <div className="mt-auto w-full pt-20">
            <footer className="w-full bg-white border-t border-gray-100 pt-12 pb-8">
                <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
                    <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm font-medium text-gray-500">
                        <Link to="/" className="hover:text-[#6366f1] transition-colors">Home</Link>
                        <Link to="/about" className="hover:text-[#6366f1] transition-colors">About</Link>
                        <Link to="/api" className="hover:text-[#6366f1] transition-colors">APIs</Link>
                        <Link to="/pricing" className="hover:text-[#6366f1] transition-colors">Pricing</Link>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                        <span>Made with</span>
                        <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        <span>By Naqi Abbas From</span>
                        <span className="text-lg leading-none" role="img" aria-label="Pakistan Flag">🇵🇰</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
