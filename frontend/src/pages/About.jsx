import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield, Zap, Lock, Ban } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 mt-12 md:mt-20 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">About ConvertBox</h1>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        We are on a mission to make file conversion simple, secure, and accessible to everyone. No hidden fees, no complicated software—just fast results.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100">
                        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-6">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                        <p className="text-gray-600">Our powerful backend ensures your files are processed in seconds, not minutes.</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100">
                        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-6">
                            <Lock className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Secure & Private</h3>
                        <p className="text-gray-600">Your files are encrypted during transfer and automatically deleted from our servers after 1 hour.</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100">
                        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-6">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Reliable Quality</h3>
                        <p className="text-gray-600">We preserve your file's original quality while converting it to the format you need.</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100">
                        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-6">
                            <Ban className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">No Ads</h3>
                        <p className="text-gray-600">Enjoy a clean, distraction-free interface with absolutely no intrusive advertisements.</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default About;
