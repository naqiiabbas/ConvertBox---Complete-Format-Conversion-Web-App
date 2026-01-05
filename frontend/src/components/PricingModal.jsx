import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const PricingModal = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl relative z-10"
                    >
                        <div className="bg-[#6366f1] p-8 text-white text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-4">
                                <Star className="w-6 h-6 text-white" fill="currentColor" />
                            </div>
                            <h2 className="text-3xl font-bold mb-2">Go Premium</h2>
                            <p className="text-indigo-100">Unlock unlimited conversions and faster speeds.</p>
                        </div>

                        <div className="p-8">
                            <div className="bg-indigo-50 rounded-2xl p-6 mb-6 border border-indigo-100">
                                <span className="text-[#6366f1] font-bold text-sm tracking-wider uppercase mb-2 block">Special Offer</span>
                                <h3 className="text-2xl font-bold text-gray-900 mb-1">Free for 1 Year</h3>
                                <p className="text-gray-600 text-sm">Enjoy all premium features reasonably free for next 12 months.</p>
                            </div>

                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-3 text-gray-700">
                                    <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                    Unlimited Conversions
                                </li>
                                <li className="flex items-center gap-3 text-gray-700">
                                    <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                    Priority Processing
                                </li>
                                <li className="flex items-center gap-3 text-gray-700">
                                    <div className="bg-green-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-green-600" /></div>
                                    No File Size Limits
                                </li>
                            </ul>

                            <button
                                onClick={onClose}
                                className="w-full bg-[#6366f1] text-white py-3.5 rounded-xl font-bold hover:bg-[#4f46e5] transition-colors"
                            >
                                Claim Free Year
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PricingModal;
