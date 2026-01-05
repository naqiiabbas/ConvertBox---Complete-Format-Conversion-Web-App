import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const PricingPage = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 mt-12 md:mt-20 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-4 rounded-xl text-center mb-12 shadow-lg max-w-3xl mx-auto"
                >
                    <p className="font-bold text-lg">🎉 Limited Offer: Enjoy Premium & Unlimited Downloads for 365 Days!</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-gray-500">Choose the plan that's right for you.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Free Plan */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-[32px] border border-gray-200 bg-white"
                    >
                        <h3 className="text-2xl font-bold mb-2">Basic</h3>
                        <p className="text-gray-500 mb-6">For casual users.</p>
                        <div className="flex items-baseline gap-1 mb-8">
                            <span className="text-4xl font-bold">$0</span>
                            <span className="text-gray-500">/month</span>
                        </div>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-gray-400" />
                                5 conversions per day
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-gray-400" />
                                Standard speed
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-gray-400" />
                                100MB file limit
                            </li>
                        </ul>

                        <button className="w-full py-4 rounded-xl border-2 border-gray-200 font-bold hover:bg-gray-50 transition-colors">
                            Current Plan
                        </button>
                    </motion.div>

                    {/* Premium Plan */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-[32px] border-2 border-[#6366f1] bg-[#f8faff] relative overflow-hidden"
                    >
                        <div className="absolute top-6 right-6 bg-[#6366f1] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Recommended
                        </div>

                        <h3 className="text-2xl font-bold mb-2 text-[#6366f1]">Pro</h3>
                        <p className="text-gray-500 mb-6">For power users.</p>
                        <div className="flex items-baseline gap-1 mb-8">
                            <span className="text-4xl font-bold">$9</span>
                            <span className="text-gray-500">/month</span>
                        </div>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                Unlimited conversions
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                Priority processing speeds
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                2GB file limit
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                No ads
                            </li>
                        </ul>

                        <button className="w-full py-4 rounded-xl bg-[#6366f1] text-white font-bold hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-200">
                            Upgrade Now
                        </button>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PricingPage;
