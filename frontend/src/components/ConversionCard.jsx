import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ConversionCard = ({ from, to, icon, path, ...props }) => {
    return (
        <Link to={path} className="block group">
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all h-full"
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-indigo-50 rounded-xl group-hover:bg-indigo-100 transition-colors">
                        {icon}
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {props.title || (to ? `${from} to ${to}` : from)}
                </h3>
                <p className="text-sm text-gray-500">
                    {props.description || (to ? `Convert ${from} files to ${to} online & free` : `Process ${from} files`)}
                </p>
            </motion.div>
        </Link>
    );
};

export default ConversionCard;
