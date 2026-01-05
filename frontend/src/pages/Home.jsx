import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import PricingModal from '../components/PricingModal';
import ConversionCard from '../components/ConversionCard';
import Footer from '../components/Footer';
import { FileText, Image, Video, Music } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const [showPricing, setShowPricing] = useState(false);

    // Configuration for conversion options
    const conversionOptions = [
        { from: 'PDF', to: 'Word', icon: <FileText className="w-6 h-6 text-blue-500" />, path: '/convert/pdf-to-word' },
        { from: 'Word', to: 'PDF', icon: <FileText className="w-6 h-6 text-blue-500" />, path: '/convert/word-to-pdf' },
        { from: 'PPT', to: 'PDF', icon: <FileText className="w-6 h-6 text-orange-500" />, path: '/convert/ppt-to-pdf' },
        { from: 'PNG', to: 'JPG', icon: <Image className="w-6 h-6 text-purple-500" />, path: '/convert/png-to-jpg' },
        { from: 'JPG', to: 'PNG', icon: <Image className="w-6 h-6 text-pink-500" />, path: '/convert/jpg-to-png' },
        { from: 'PNG', to: 'WEBP', icon: <Image className="w-6 h-6 text-indigo-500" />, path: '/convert/png-to-webp' },
        { from: 'YouTube', to: 'MP3', icon: <Music className="w-6 h-6 text-red-500" />, path: '/convert/youtube-to-mp3' },
        { title: 'Compress PNG', description: 'Reduce file size of PNG images', icon: <Image className="w-6 h-6 text-teal-500" />, path: '/convert/compress-png' },
        { title: 'Compress JPG', description: 'Reduce file size of JPG images', icon: <Image className="w-6 h-6 text-teal-500" />, path: '/convert/compress-jpg' },
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 pb-20 flex flex-col">
            {/* Single Navbar */}
            <Navbar onOpenPricing={() => setShowPricing(true)} />
            <PricingModal isOpen={showPricing} onClose={() => setShowPricing(false)} />

            <main className="flex flex-col items-center mt-16 md:mt-24 px-6 text-center max-w-7xl mx-auto flex-grow">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center w-full"
                >
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                        ConvertBox
                    </h1>

                    <p className="text-gray-500 max-w-3xl text-lg md:text-xl leading-relaxed mb-16">
                        Select the format you want to convert. We support nearly all audio, video, document, ebook, archive, image, spreadsheet, and presentation formats.
                    </p>

                    {/* Conversion Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full text-left">
                        {conversionOptions.map((option, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <ConversionCard {...option} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 w-full max-w-4xl bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center">
                        <h3 className="text-2xl font-bold mb-3 text-gray-900">Don't see what you're looking for?</h3>
                        <p className="text-gray-500 mb-6">Request more conversion methods and we will consider adding them to our platform.</p>
                        <a
                            href="mailto:support@convertbox.com?subject=New Conversion Method Request"
                            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-indigo-600 bg-indigo-100 hover:bg-indigo-200 transition-colors"
                        >
                            Request Feature
                        </a>
                    </div>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
